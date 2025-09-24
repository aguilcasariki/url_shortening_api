-- CreateTable
CREATE TABLE "public"."urls" (
    "id" SERIAL NOT NULL,
    "short_code" VARCHAR(255) NOT NULL,
    "original_url" VARCHAR(255) NOT NULL,
    "short_url" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "urls_pkey" PRIMARY KEY ("id")
);
