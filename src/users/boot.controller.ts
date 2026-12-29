import { Controller, Get, Req } from '@nestjs/common';
import type { Request } from 'express';
import { ok, SR } from '../common/server-response.js';
import { playerIsFromIran, readClientHints, regionMark } from './iran.js';

@Controller()
export class BootController {
  @Get('boot')
  async boot(@Req() req: Request): Promise<SR> {
    const fromIran = await playerIsFromIran(readClientHints(req));
    return ok(regionMark(fromIran));
  }
}
