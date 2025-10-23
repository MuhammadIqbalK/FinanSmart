import 'dotenv/config';
import express, { Request, Response } from 'express';
import cors from 'cors';
import authRoutes from './routes/auth';
import financialRoutes from './routes/financial';
import chatbotRoutes from './routes/chatbot';
import goalsRoutes from './routes/goals';

const app = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/financial', financialRoutes);
app.use('/api/chatbot', chatbotRoutes);
app.use('/api/goals', goalsRoutes);

app.get('/', (req: Request, res: Response) => {
  res.send('FinanSmart API is running!');
});

app.listen(port, () => {
  console.log(`API server listening on port ${port}`);
});
