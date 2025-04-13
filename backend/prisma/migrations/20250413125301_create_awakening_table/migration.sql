-- CreateTable
CREATE TABLE "Awakening" (
    "id" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "link" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Awakening_pkey" PRIMARY KEY ("id")
);
