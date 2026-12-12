import 'dotenv/config';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

describe('Library API (e2e)', () => {
  let app: INestApplication<App>;
  let jwtService: JwtService;

  const prisma = {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
    book: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      count: jest.fn(),
      create: jest.fn(),
    },
    genre: {
      findUnique: jest.fn(),
    },
    borrowRequest: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
    booking: {
      findMany: jest.fn(),
      findFirst: jest.fn(),
      create: jest.fn(),
    },
    space: {
      findUnique: jest.fn(),
      findMany: jest.fn(),
    },
    $transaction: jest.fn(),
  };

  let patronToken: string;
  let librarianToken: string;

  beforeAll(async () => {
    process.env.JWT_SECRET =
      process.env.JWT_SECRET || 'test-only-secret-for-e2e';

    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(PrismaService)
      .useValue(prisma)
      .compile();

    app = moduleRef.createNestApplication();

    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
      }),
    );

    await app.init();

    jwtService = app.get(JwtService);

    patronToken = await jwtService.signAsync({
      sub: 10,
      email: 'patron@example.com',
      role: 'PATRON',
    });

    librarianToken = await jwtService.signAsync({
      sub: 20,
      email: 'librarian@example.com',
      role: 'LIBRARIAN',
    });
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /books should return the public catalogue', async () => {
    prisma.book.findMany.mockResolvedValue([
      { id: 1, title: 'Test Book', author: 'Test Author' },
    ]);
    prisma.book.count.mockResolvedValue(1);

    await request(app.getHttpServer())
      .get('/books')
      .expect(200)
      .expect((response) => {
        expect(response.body.data).toHaveLength(1);
        expect(response.body.meta.total).toBe(1);
      });
  });

  it('GET /bookings should reject unauthenticated requests', async () => {
    await request(app.getHttpServer())
      .get('/bookings')
      .expect(401);
  });

  it('GET /bookings should reject patrons', async () => {
    await request(app.getHttpServer())
      .get('/bookings')
      .set('Authorization', `Bearer ${patronToken}`)
      .expect(403);
  });

  it('GET /bookings should allow librarians', async () => {
    prisma.booking.findMany.mockResolvedValue([]);

    await request(app.getHttpServer())
      .get('/bookings')
      .set('Authorization', `Bearer ${librarianToken}`)
      .expect(200)
      .expect([]);
  });

  it('GET /borrow-requests should reject unauthenticated requests', async () => {
    await request(app.getHttpServer())
      .get('/borrow-requests')
      .expect(401);
  });

  it('GET /borrow-requests should reject patrons', async () => {
    await request(app.getHttpServer())
      .get('/borrow-requests')
      .set('Authorization', `Bearer ${patronToken}`)
      .expect(403);
  });

  it('GET /bookings/calendar should reject invalid date ranges', async () => {
    await request(app.getHttpServer())
      .get('/bookings/calendar')
      .query({
        start: '2026-12-15T12:00:00.000Z',
        end: '2026-12-14T12:00:00.000Z',
      })
      .set('Authorization', `Bearer ${patronToken}`)
      .expect(400);
  });

  it('POST /bookings should reject invalid booking payloads', async () => {
    await request(app.getHttpServer())
      .post('/bookings')
      .set('Authorization', `Bearer ${patronToken}`)
      .send({
        spaceId: -1,
        startTime: 'not-a-date',
        endTime: 'not-a-date',
      })
      .expect(400);
  });
});