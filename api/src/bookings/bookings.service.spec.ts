
import { jest } from '@jest/globals';
import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';

// Mock PrismaService so the generated Prisma client is not loaded.
jest.mock('../prisma/prisma.service', () => ({
  PrismaService: class PrismaService {},
}));

import { BookingsService } from './bookings.service';

describe('BookingsService', () => {
  let service: BookingsService;

  const prisma = {
    space: {
      findUnique: jest.fn<() => Promise<any>>(),
    },
    booking: {
      findFirst: jest.fn<() => Promise<any>>(),
      create: jest.fn<() => Promise<any>>(),
      findMany: jest.fn<() => Promise<any>>(),
    },
  };

  const validDto = {
    spaceId: 1,
    startTime: '2026-12-14T09:00:00.000Z',
    endTime: '2026-12-14T12:00:00.000Z',
  };

  beforeEach(() => {
    jest.clearAllMocks();

    service = new BookingsService(prisma as any);

    prisma.space.findUnique.mockResolvedValue({
      id: 1,
      name: 'Computer Lab',
      isActive: true,
    });

    prisma.booking.findFirst.mockResolvedValue(null);

    prisma.booking.create.mockResolvedValue({
      id: 1,
      ...validDto,
    });
  });

  describe('create', () => {
    it('should create a booking when the space is available', async () => {
      const result = await service.create(10, validDto);

      expect(prisma.space.findUnique).toHaveBeenCalledWith({
        where: { id: 1 },
      });

      expect(prisma.booking.findFirst).toHaveBeenCalled();

      expect(prisma.booking.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: {
            userId: 10,
            spaceId: 1,
            startTime: new Date(validDto.startTime),
            endTime: new Date(validDto.endTime),
          },
        }),
      );

      expect(result).toBeDefined();
    });

    it('should reject a booking that overlaps an existing booking', async () => {
      prisma.booking.findFirst.mockResolvedValue({
        id: 5,
        spaceId: 1,
        status: 'PENDING',
      });

      await expect(
        service.create(10, validDto),
      ).rejects.toThrow(ConflictException);

      expect(prisma.booking.create).not.toHaveBeenCalled();
    });

    it('should reject an end time that is before or equal to the start time', async () => {
      const invalidDto = {
        ...validDto,
        endTime: '2026-12-14T09:00:00.000Z',
      };

      await expect(
        service.create(10, invalidDto),
      ).rejects.toThrow(BadRequestException);

      expect(prisma.space.findUnique).not.toHaveBeenCalled();
    });

    it('should reject a space that does not exist or is inactive', async () => {
      prisma.space.findUnique.mockResolvedValue({
        id: 1,
        name: 'Computer Lab',
        isActive: false,
      });

      await expect(
        service.create(10, validDto),
      ).rejects.toThrow(NotFoundException);

      expect(prisma.booking.create).not.toHaveBeenCalled();
    });
  });
});
