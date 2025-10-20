-- AlterTable
ALTER TABLE "Basket" ADD COLUMN "category" TEXT;
ALTER TABLE "Basket" ADD COLUMN "image" TEXT;

-- AlterTable
ALTER TABLE "Merchant" ADD COLUMN "description" TEXT;
ALTER TABLE "Merchant" ADD COLUMN "image" TEXT;
ALTER TABLE "Merchant" ADD COLUMN "rating" REAL;
