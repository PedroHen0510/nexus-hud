import { Request, Response } from 'express';

export class AuthController {
  static steamLogin(req: Request, res: Response) {
    return res.json({
      message: 'Steam auth started',
    });
  }

  static steamCallback(req: Request, res: Response) {
    return res.json({
      message: 'Steam auth callback',
    });
  }
}
