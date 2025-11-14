import { Injectable } from '@nestjs/common';
import PDFDocument from 'pdfkit';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class PdfService {
  async generateLoanContract(data: {
    name: string;
    amount: number;
    termMonths: number;
    installment: number;
    totalCost: number;
  }): Promise<string> {
    const doc = new PDFDocument();
    const filePath = path.join(__dirname, `../../../contracts/contrato_${Date.now()}.pdf`);
    const stream = fs.createWriteStream(filePath);
    doc.pipe(stream);

    doc.fontSize(18).text('CONTRATO DE EMPRÉSTIMO', { align: 'center' });
    doc.moveDown();

    doc.fontSize(12).text(`Cliente: ${data.name}`);
    doc.text(`Valor do Empréstimo: R$ ${data.amount.toFixed(2)}`);
    doc.text(`Prazo: ${data.termMonths} meses`);
    doc.text(`Valor da Parcela: R$ ${data.installment.toFixed(2)}`);
    doc.text(`Custo Total: R$ ${data.totalCost.toFixed(2)}`);
    doc.moveDown();
    doc.text('As partes concordam com as condições descritas neste contrato.', {
      align: 'justify',
    });
    doc.moveDown(2);
    doc.text('Assinatura do Cliente: __________________________');
    doc.text('Assinatura da Instituição: ________________________');

    doc.end();

    await new Promise<void>((resolve) => {
    stream.on('finish', () => resolve());
    });
    
    return filePath; // caminho do PDF gerado
  }
}
