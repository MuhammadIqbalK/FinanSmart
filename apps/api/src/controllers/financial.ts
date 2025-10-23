import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();

const incomeSchema = z.object({
  amount: z.number().positive(),
  category: z.string(),
  date: z.string().transform(str => new Date(str)),
  is_recurring: z.boolean().optional(),
  frequency: z.string().optional(),
  notes: z.string().optional(),
});

const expenseSchema = z.object({
  amount: z.number().positive(),
  category: z.string(),
  date: z.string().transform(str => new Date(str)),
  is_recurring: z.boolean().optional(),
  frequency: z.string().optional(),
  notes: z.string().optional(),
});

export const getDashboard = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const currentDate = new Date();
    const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const endOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);

    // Get current month income and expenses
    const [incomeRecords, expenseRecords] = await Promise.all([
      prisma.incomeRecord.findMany({
        where: {
          user_id: userId,
          date: {
            gte: startOfMonth,
            lte: endOfMonth,
          }
        }
      }),
      prisma.expenseRecord.findMany({
        where: {
          user_id: userId,
          date: {
            gte: startOfMonth,
            lte: endOfMonth,
          }
        }
      })
    ]);

    // Calculate totals
    const totalIncome = incomeRecords.reduce((sum, record) => sum + record.amount, 0);
    const totalExpenses = expenseRecords.reduce((sum, record) => sum + record.amount, 0);
    const netCashflow = totalIncome - totalExpenses;
    const savingRate = totalIncome > 0 ? (netCashflow / totalIncome) * 100 : 0;

    // Get expense breakdown by category
    const expenseBreakdown = expenseRecords.reduce((acc, record) => {
      acc[record.category] = (acc[record.category] || 0) + record.amount;
      return acc;
    }, {} as Record<string, number>);

    // Get recent transactions (last 10)
    const recentTransactions = await prisma.$queryRaw`
      SELECT 'income' as type, amount, category, date, notes, created_at
      FROM "IncomeRecord" 
      WHERE user_id = ${userId}
      UNION ALL
      SELECT 'expense' as type, amount, category, date, notes, created_at
      FROM "ExpenseRecord" 
      WHERE user_id = ${userId}
      ORDER BY date DESC, created_at DESC
      LIMIT 10
    `;

    // Get active goals
    const activeGoals = await prisma.goal.findMany({
      where: {
        user_id: userId,
        status: 'active'
      },
      orderBy: { priority: 'desc' }
    });

    res.json({
      summary: {
        totalIncome,
        totalExpenses,
        netCashflow,
        savingRate: Math.round(savingRate * 100) / 100,
        budgetStatus: 'on_track' // TODO: Implement budget checking
      },
      expenseBreakdown,
      recentTransactions,
      activeGoals: activeGoals.slice(0, 3), // Show top 3 goals
      aiInsights: [
        {
          type: 'tip',
          message: savingRate < 20 ? 
            'Pertimbangkan untuk meningkatkan tingkat tabungan Anda. Target yang baik adalah minimal 20% dari pendapatan.' :
            'Bagus! Tingkat tabungan Anda sudah baik. Pertahankan kebiasaan ini.'
        },
        {
          type: 'alert',
          message: netCashflow < 0 ? 
            'Pengeluaran Anda melebihi pendapatan bulan ini. Periksa kembali anggaran Anda.' :
            null
        }
      ].filter(insight => insight.message)
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const addIncome = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const data = incomeSchema.parse(req.body);

    const incomeRecord = await prisma.incomeRecord.create({
      data: {
        ...data,
        user_id: userId,
      }
    });

    res.status(201).json({
      message: 'Income record added successfully',
      record: incomeRecord
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid input', details: error.errors });
    }
    
    console.error('Add income error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const addExpense = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const data = expenseSchema.parse(req.body);

    const expenseRecord = await prisma.expenseRecord.create({
      data: {
        ...data,
        user_id: userId,
      }
    });

    res.status(201).json({
      message: 'Expense record added successfully',
      record: expenseRecord
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid input', details: error.errors });
    }
    
    console.error('Add expense error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getTransactions = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const { type, limit = 50, offset = 0 } = req.query;

    let whereClause = `WHERE user_id = '${userId}'`;
    if (type === 'income') {
      whereClause += ` AND type = 'income'`;
    } else if (type === 'expense') {
      whereClause += ` AND type = 'expense'`;
    }

    const transactions = await prisma.$queryRaw`
      SELECT 'income' as type, amount, category, date, notes, created_at
      FROM "IncomeRecord" 
      WHERE user_id = ${userId}
      UNION ALL
      SELECT 'expense' as type, amount, category, date, notes, created_at
      FROM "ExpenseRecord" 
      WHERE user_id = ${userId}
      ORDER BY date DESC, created_at DESC
      LIMIT ${parseInt(limit as string)} OFFSET ${parseInt(offset as string)}
    `;

    res.json({ transactions });
  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
