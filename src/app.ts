import express from 'express';
import cors from 'cors';
// import router from './routes';
// import globalErrorHandler from './middlewares/globalErrorHandler';

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get('/branches', (req, res) => {
  const branches = [
    { id: 1, name: 'Branch 1' },
    { id: 2, name: 'Branch 2' },
  ];
  res.status(200).json({
    success: true,
    data: branches,
  });
});

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Express TypeScript API is running',
  });
});
// Register all application routes
// app.use('/api/v1', router);
// // Global error handler
// app.use(globalErrorHandler);
export default app;