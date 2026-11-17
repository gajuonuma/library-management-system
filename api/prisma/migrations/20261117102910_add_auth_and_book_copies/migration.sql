-- Add the number of copies available for each book.
ALTER TABLE "Book"
ADD COLUMN "totalCopies" INTEGER NOT NULL DEFAULT 1;

-- Add the password hash column as nullable first.
ALTER TABLE "User"
ADD COLUMN "passwordHash" TEXT;

-- The User table was verified to contain zero records.
-- Make passwordHash mandatory after adding the column.
ALTER TABLE "User"
ALTER COLUMN "passwordHash" SET NOT NULL;