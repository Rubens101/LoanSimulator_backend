import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LoanService {
  constructor(private prisma: PrismaService) {}

  async simulateLoan(amount: number, termMonths: number, userScore: number) {
    // Taxa de juros base (mock)
    let interestRate = 0.03;

    // Ajuste de taxa conforme score
    if (userScore >= 800) interestRate = 0.02;
    else if (userScore < 600) interestRate = 0.04;

    // IOF: 0,38% fixo + 0,0082% ao dia (média 30 dias/mês)
    const iof = amount * (0.0038 + 0.000082 * termMonths * 30);

    // Custo efetivo total (CET) com base no IOF e juros
    const cet = interestRate + 0.005;

    // Valor total com juros compostos (simples para simulação)
    const totalCost = amount * Math.pow(1 + interestRate, termMonths / 12) + iof;

    // Valor da parcela
    const installment = totalCost / termMonths;

    // Salva simulação (opcional)
    const loan = await this.prisma.loan.create({
      data: {
        amount,
        termMonths,
        interestRate,
        cet,
        iof,
        totalCost,
        userScore,
      },
    });

    return { ...loan, installment };
  }
}
