-- CreateTable
CREATE TABLE "Estado" (
    "id" SERIAL NOT NULL,
    "uf" TEXT NOT NULL,
    "regiao" TEXT NOT NULL,
    "codigo" INTEGER NOT NULL,
    "ddds" TEXT NOT NULL,

    CONSTRAINT "Estado_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Estado_uf_key" ON "Estado"("uf");

-- CreateIndex
CREATE UNIQUE INDEX "Estado_codigo_key" ON "Estado"("codigo");
