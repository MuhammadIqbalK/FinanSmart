import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();

const goalSchema = z.object({
  goal_name: z.string().min(1),
  target_amount: z.number().positive(),
  target_date: z.string().transform(str => new Date(str)),
  current_savings: z.number().min(0).optional(),
  priority: z.enum(['High', 'Medium', 'Low']).optional(),
});

export const createGoal = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const data = goalSchema.parse(req.body);

    const goal = await prisma.goal.create({
      data: {
        ...data,
        user_id: userId,
        current_savings: data.current_savings || 0,
        priority: data.priority || 'Medium',
        status: 'active',
      }
    });

    res.status(201).json({
      message: 'Goal created successfully',
      goal
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid input', details: error.errors });
    }
    
    console.error('Create goal error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getGoals = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    //const { status = 'active' } = req.query;

    const goals = await prisma.goal.findMany({
      where: {
        user_id: userId,
        //status: status as string
      },
      orderBy: [
        { priority: 'desc' },
        { target_date: 'asc' }
      ]
    });

    // Calculate progress for each goal
    const goalsWithProgress = goals.map(goal => {
      const progress = goal.target_amount > 0 ? (goal.current_savings / goal.target_amount) * 100 : 0;
      const monthsRemaining = Math.ceil((goal.target_date.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24 * 30));
      const monthlyTarget = monthsRemaining > 0 ? (goal.target_amount - goal.current_savings) / monthsRemaining : 0;
      
      return {
        ...goal,
        progress: Math.round(progress * 100) / 100,
        months_remaining: monthsRemaining,
        monthly_target: Math.round(monthlyTarget),
        status_text: progress >= 100 ? 'Completed' : 
                    monthsRemaining <= 0 ? 'Overdue' : 
                    progress >= 80 ? 'On Track' : 
                    progress >= 50 ? 'Behind' : 'Just Started'
      };
    });

    res.json({ goals: goalsWithProgress });
  } catch (error) {
    console.error('Get goals error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateGoal = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const { id } = req.params;
    const updateData = req.body;

    // Check if goal belongs to user
    const existingGoal = await prisma.goal.findFirst({
      where: {
        id,
        user_id: userId
      }
    });

    if (!existingGoal) {
      return res.status(404).json({ error: 'Goal not found' });
    }

    const goal = await prisma.goal.update({
      where: { id },
      data: updateData
    });

    res.json({
      message: 'Goal updated successfully',
      goal
    });
  } catch (error) {
    console.error('Update goal error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteGoal = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const { id } = req.params;

    // Check if goal belongs to user
    const existingGoal = await prisma.goal.findFirst({
      where: {
        id,
        user_id: userId
      }
    });

    if (!existingGoal) {
      return res.status(404).json({ error: 'Goal not found' });
    }

    await prisma.goal.delete({
      where: { id }
    });

    res.json({ message: 'Goal deleted successfully' });
  } catch (error) {
    console.error('Delete goal error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const addSavingsToGoal = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const { id } = req.params;
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Amount must be positive' });
    }

    // Check if goal belongs to user
    const existingGoal = await prisma.goal.findFirst({
      where: {
        id,
        user_id: userId
      }
    });

    if (!existingGoal) {
      return res.status(404).json({ error: 'Goal not found' });
    }

    const newSavings = existingGoal.current_savings + amount;
    const isCompleted = newSavings >= existingGoal.target_amount;

    const goal = await prisma.goal.update({
      where: { id },
      data: {
        current_savings: newSavings,
        status: isCompleted ? 'completed' : existingGoal.status
      }
    });

    res.json({
      message: isCompleted ? 'Goal completed! Congratulations!' : 'Savings added successfully',
      goal
    });
  } catch (error) {
    console.error('Add savings error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
