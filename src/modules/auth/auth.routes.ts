import { Router } from 'express';
import { AuthController } from './auth.controller';

const authRoutes = Router();

// Iniciar autenticação Steam
authRoutes.get('/steam', AuthController.steamLogin);

// Callback da Steam
authRoutes.get('/steam/callback', AuthController.steamCallback);

export { authRoutes };
