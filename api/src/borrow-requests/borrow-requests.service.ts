
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BorrowStatus } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowStatusDto } from './dto/update-borrow-status.dto';
import { calculateFine } from './fine-calculator';

const BORROW_PERIOD_DAYS = 14;
const FINE_RATE_PER_DAY = 100;

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    return this.prisma.$transaction(async (tx) => {
      const books = await tx.book.findMany({
        where: {
          id: { in: dto.bookIds },
        },
        select: { id: true },
      });

      if (books.length !== dto.bookIds.length) {
        throw new BadRequestException(
          'One or more selected books do not exist',
        );
      }

      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + BORROW_PERIOD_DAYS);

      return Promise.all(
        dto.bookIds.map((bookId) =>
          tx.borrowRequest.create({
            data: {
              userId,
              bookId,
              dueDate,
            },
            include: {
              book: true,
              user: {
                select: {
                  id: true,
                  name: true,
                  email: true,
                },
              },
            },
          }),
        ),
      );
    });
  }

  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        book: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateStatus(
    id: number,
    dto: UpdateBorrowStatusDto,
  ) {
    const borrowRequest =
      await this.prisma.borrowRequest.findUnique({
        where: { id },
      });

    if (!borrowRequest) {
      throw new NotFoundException(
        `Borrow request ${id} was not found`,
      );
    }

    if (borrowRequest.status === BorrowStatus.RETURNED) {
      throw new BadRequestException(
        'A returned borrow request cannot be updated again',
      );
    }

    if (dto.status === BorrowStatus.RETURNED) {
      const returnDate = new Date();

      const fineAmount = calculateFine(
        borrowRequest.dueDate,
        returnDate,
        FINE_RATE_PER_DAY,
      );

      return this.prisma.borrowRequest.update({
        where: { id },
        data: {
          status: BorrowStatus.RETURNED,
          returnDate,
          fineAmount,
        },
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
          book: true,
        },
      });
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: { status: dto.status },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        book: true,
      },
    });
  }
}
