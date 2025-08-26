/*
  Warnings:

  - You are about to drop the `AddClient` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Client` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Jay` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `User` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "public"."AddClient";

-- DropTable
DROP TABLE "public"."Client";

-- DropTable
DROP TABLE "public"."Jay";

-- DropTable
DROP TABLE "public"."User";

-- CreateTable
CREATE TABLE "public"."Clients" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "gstin" TEXT NOT NULL,
    "phoneNumber" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "clientType" TEXT NOT NULL,
    "creditLimit" INTEGER,
    "billingAddress" TEXT,
    "shippingAddress" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Clients_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Clients_gstin_key" ON "public"."Clients"("gstin");

-- CreateIndex
CREATE UNIQUE INDEX "Clients_phoneNumber_key" ON "public"."Clients"("phoneNumber");

-- CreateIndex
CREATE UNIQUE INDEX "Clients_email_key" ON "public"."Clients"("email");
