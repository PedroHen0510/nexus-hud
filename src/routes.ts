import { Router, Request, Response } from 'express';
import { authRoutes } from './modules/auth/auth.routes';

const routes = Router();

routes.get('/health', (req: Request, res: Response) => {
  return res.json({ status: 'ok' });
});

routes.use('/auth', authRoutes);

export { routes };
