import 'dotenv/config';
import express from 'express';
import cors from 'cors';

import { routes } from './routes';

const app = express();

// Middlewares globais
app.use(cors());
app.use(express.json());

// Rotas
app.use('/api', routes);

export { app };
