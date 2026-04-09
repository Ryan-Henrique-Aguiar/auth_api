import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const estados = [
    { uf: 'SP', regiao: 'Sudeste', codigo: 35, ddds: '11,12,13,14,15,16,17,18,19' },
    { uf: 'RJ', regiao: 'Sudeste', codigo: 33, ddds: '21,22,24' },
    { uf: 'MG', regiao: 'Sudeste', codigo: 31, ddds: '31,32,33,34,35,37,38' },
    { uf: 'PR', regiao: 'Sul', codigo: 41, ddds: '41,42,43,44,45,46' },
    { uf: 'RS', regiao: 'Sul', codigo: 43, ddds: '51,53,54,55' },
    { uf: 'BA', regiao: 'Nordeste', codigo: 29, ddds: '71,73,74,75,77' },
    { uf: 'DF', regiao: 'Centro-Oeste', codigo: 53, ddds: '61' },
    { uf: 'CE', regiao: 'Nordeste', codigo: 23, ddds: '85,88' },
    { uf: 'PE', regiao: 'Nordeste', codigo: 26, ddds: '81,87' },
  ];

  console.log('Iniciando o povoamento do banco...');

  for (const estado of estados) {
    await prisma.estado.upsert({
      where: { uf: estado.uf },
      update: {}, // Se já existir, não faz nada
      create: estado, // Se não existir, cria
    });
  }

  console.log('Banco de dados populado com sucesso!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });