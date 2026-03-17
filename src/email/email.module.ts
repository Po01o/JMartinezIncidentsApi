import { Module } from '@nestjs/common';
import { EmailService } from './email.service';
import nodemailer from 'nodemailer';

@Module({
  providers: [EmailService],
  exports: [EmailService]
})
export class EmailModule {}
