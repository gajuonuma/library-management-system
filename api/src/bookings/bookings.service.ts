
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BookingStatus } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, dto: CreateBookingDto) {
    const startTime = new Date(dto.startTime);
    const endTime = new Date(dto.endTime);

    if (endTime <= startTime) {
      throw new BadRequestException(
        'The booking end time must be after its start time',
      );
    }

    const space = await this.prisma.space.findUnique({
      where: { id: dto.spaceId },
    });

    if (!space || !space.isActive) {
      throw new NotFoundException(
        'The selected space does not exist or is unavailable',
      );
    }

    const conflictingBooking =
      await this.prisma.booking.findFirst({
        where: {
          spaceId: dto.spaceId,
          status: {
            in: [
              BookingStatus.PENDING,
              BookingStatus.CONFIRMED,
            ],
          },
          startTime: { lt: endTime },
          endTime: { gt: startTime },
        },
      });

    if (conflictingBooking) {
      throw new ConflictException(
        'This space is already booked for the selected time',
      );
    }

    return this.prisma.booking.create({
      data: {
        userId,
        spaceId: dto.spaceId,
        startTime,
        endTime,
      },
      include: {
        space: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.booking.findMany({
      include: {
        space: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: { startTime: 'asc' },
    });
  }
}
