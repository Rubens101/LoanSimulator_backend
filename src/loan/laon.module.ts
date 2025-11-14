import { Module } from '@nestjs/common';
import { LoanService } from './loan.service';
import { LoanController } from './loan.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { PdfService } from '../pdf/pdf.service';
import { MailService } from '../email/email.service';

@Module({
  imports: [PrismaModule],
  controllers: [LoanController],
  providers: [LoanService, PdfService, MailService],
})
export class LoanModule {}
