import express from 'express';
import cors from 'cors';
import { requestLogger } from './middlewares/logger.middleware';
import { globalErrorHandler } from './middlewares/errorHandler.middleware';

// Importar rutas individuales existentes
import userRoutes from './routes/user.routes';
import environmentRoutes from './routes/environment.routes';
import equiposRoutes from './routes/equipos.routes';
import loanRoutes from './routes/loan.routes';

const app = express();

// 1. Middlewares Globales Iniciales
app.use(cors());
app.use(requestLogger);

// 2. Parser del Cuerpo (JSON)
app.use(express.json());

// 3. Ruta de Salud
app.get('/api/v1/health', (_req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'ControlLabs API operando correctamente',
    timestamp: new Date().toISOString()
  });
});
app.get('/__test/error', (_req, _res, next) => {
  next(new Error('Error de prueba'));
});

// 4. Montar los Módulos de la API
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/environments', environmentRoutes);
app.use('/api/v1/equipos', equiposRoutes);
app.use('/api/v1/loans', loanRoutes);

// 5. Ruta No Encontrada (404)
app.use((_req, res) => {
  res.status(404).json({ success: false, error: 'Ruta no encontrada.' });
});

// 6. Manejador Global de Errores
app.use(globalErrorHandler);

export default app;