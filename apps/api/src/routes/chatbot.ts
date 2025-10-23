import { Router } from 'express';
import { sendMessage, getChatHistory } from '../controllers/chatbot';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// All routes require authentication
router.use(authenticateToken);

// Chat routes
router.post('/message', sendMessage);
router.get('/history', getChatHistory);

export default router;
