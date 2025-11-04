import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  @Get('profile')
  getProfile(@Req() req) {
    return req.user; // hasil dari validate() di JwtStrategy
  }
}
