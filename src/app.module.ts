import { Module } from '@nestjs/common';
import { LoanModule } from './loan/laon.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [PrismaModule, LoanModule],
})
export class AppModule {}
