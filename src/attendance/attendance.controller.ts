import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { User } from '../users/entities/user.entity';
import { ReadUserDto } from '..users/dto/read-user.dto';

@UseGuards(JwtAuthGuard)
@Controller('attendance')
export class AttendanceController {
  @Get('profile')
  getProfile(@GetUser() user: User | ReadUserDto) {
    return user;
  }
}
