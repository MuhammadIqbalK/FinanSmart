import { Router } from 'express';
import { createGoal, getGoals, updateGoal, deleteGoal, addSavingsToGoal } from '../controllers/goals';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// All routes require authentication
router.use(authenticateToken);

// Goal routes
router.post('/', createGoal);
router.get('/', getGoals);
router.put('/:id', updateGoal);
router.delete('/:id', deleteGoal);
router.post('/:id/savings', addSavingsToGoal);

export default router;
