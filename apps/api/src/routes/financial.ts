import { Router } from 'express';
import { getDashboard, addIncome, addExpense, getTransactions } from '../controllers/financial';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// All routes require authentication
router.use(authenticateToken);

// Dashboard
router.get('/dashboard', getDashboard);

// Income & Expense management
router.post('/income', addIncome);
router.post('/expense', addExpense);
router.get('/transactions', getTransactions);

export default router;
