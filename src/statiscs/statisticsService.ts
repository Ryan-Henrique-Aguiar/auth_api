import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import axios from 'axios';

@Injectable()
export class StatisticsService {
  constructor(private prisma: PrismaService) {}

  async getInfoByDDD(ddd: string, celnumber?: string) {
    console.log(ddd)
    const estadoInfo = await this.prisma.estado.findFirst({
      where: {
        ddds: {
          contains: ddd,
        },
      },
    });

    if (!estadoInfo) throw new Error('DDD não localizado no banco');
  
    const user = await this.prisma.user.findFirst({
      where:{
        name: String(celnumber)
      }
    })
    const userId = user.id;
    // Cria na Tabela requestLog qual usuari fez requisição
    await this.prisma.requestLog.create({
      data: {
        userId,
        ddd,
        uf: estadoInfo.uf,
        regiao: estadoInfo.regiao
      }
    });

    try {
      // ✅ Endpoint atualizado — API de Agregados v3
      const url = `https://servicodados.ibge.gov.br/api/v3/agregados/6579/periodos/2024/variaveis/9324?localidades=N3[${estadoInfo.codigo}]`;
      const response = await axios.get(url);

      // A resposta vem num array aninhado
      const populacao = response.data[0]?.resultados[0]?.series[0]?.serie?.['2024'];

      return {
        uf: estadoInfo.uf,
        regiao: estadoInfo.regiao,
        populacao_atual: populacao ? parseInt(populacao) : null,
        mensagem_ura: `Você está ligando de ${estadoInfo.uf}, região ${estadoInfo.regiao}.`,
      };
    } catch (err) {
      console.error('Erro ao consultar IBGE:', err);
      return { erro: 'Falha ao conectar com o IBGE' };
    }
  }
  
}