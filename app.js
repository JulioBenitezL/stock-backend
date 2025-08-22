import express from 'express';
import cors from 'cors';
import router from './routes/index.js';

const app = express();

app.use(cors());
app.use(express.json());

// Health check endpoint para Railway
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK', 
    message: 'Stock Management API is running',
    timestamp: new Date().toISOString()
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'Stock Management API',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      insumos: '/api/insumos',
      productos: '/api/productos',
      producciones: '/api/producciones',
      ventas: '/api/ventas'
    }
  });
});

app.use('/api', router);

export default app;
