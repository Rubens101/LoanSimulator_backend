import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER, // seu e-mail
        pass: process.env.EMAIL_PASS, // senha de app do Gmail
      },
    });
  }

  async sendLoanSimulation(email: string, pdfPath: string) {
    await this.transporter.sendMail({
      from: `"Simulador de Empréstimo" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Contrato de Empréstimo',
      text: 'Segue em anexo o contrato de empréstimo gerado automaticamente.',
      attachments: [
        {
          filename: 'contrato.pdf',
          path: pdfPath,
        },
      ],
    });
  }
}
