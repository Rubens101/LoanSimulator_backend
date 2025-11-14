import { Controller, Post, Body } from '@nestjs/common';
import { LoanService } from './loan.service';
import { PdfService } from '../pdf/pdf.service';
import { MailService } from '../email/email.service';

@Controller('loan')
export class LoanController {
  constructor(
    private readonly loanService: LoanService,
    private readonly pdfService: PdfService,
    private readonly mailService: MailService,
  ) {}

  @Post('simulate')
  async simulate(@Body() body: { amount: number; termMonths: number; userScore: number }) {
    return this.loanService.simulateLoan(body.amount, body.termMonths, body.userScore);
  }

  @Post('send-contract')
  async sendContract(
    @Body()
    body: {
      name: string;
      email: string;
      amount: number;
      termMonths: number;
      installment: number;
      totalCost: number;
    },
  ) {
    const pdfPath = await this.pdfService.generateLoanContract(body);
    await this.mailService.sendLoanSimulation(body.email, pdfPath);
    return { message: 'Contrato enviado com sucesso!' };
  }
}
