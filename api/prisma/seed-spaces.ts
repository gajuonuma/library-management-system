
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL is not defined');
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

const spaces = [
  {
    name: 'Reading Room',
    description: 'Quiet individual reading space.',
    capacity: 20,
  },
  {
    name: 'Study Room',
    description: 'Space for individual or quiet study.',
    capacity: 6,
  },
  {
    name: 'Group Discussion Room',
    description: 'Room for collaborative group discussions.',
    capacity: 10,
  },
  {
    name: 'Computer Lab',
    description: 'Shared computer and research facility.',
    capacity: 20,
  },
];

async function main() {
  for (const space of spaces) {
    await prisma.space.upsert({
      where: { name: space.name },
      update: {
        description: space.description,
        capacity: space.capacity,
        isActive: true,
      },
      create: space,
    });
  }

  console.log(`Created or updated ${spaces.length} library spaces.`);
}

main()
  .catch((error) => {
    console.error('Space seeding failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
