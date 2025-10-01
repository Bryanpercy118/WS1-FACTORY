import express from 'express';
import vmRoutes from './routes/vmRoutes.js';

const app = express();
app.use(express.json());
app.use('/api/v1/provision', vmRoutes);

export default app;
