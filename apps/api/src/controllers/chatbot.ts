import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();

const chatMessageSchema = z.object({
  message: z.string().min(1),
  session_id: z.string().optional(),
});

export const sendMessage = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const { message, session_id } = chatMessageSchema.parse(req.body);
    
    // Generate session ID if not provided
    const currentSessionId = session_id || `session_${userId}_${Date.now()}`;

    // Save user message
    await prisma.chatMessage.create({
      data: {
        user_id: userId,
        session_id: currentSessionId,
        role: 'user',
        message_text: message,
      }
    });

    // Get user's financial data for context
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        income_records: {
          take: 10,
          orderBy: { date: 'desc' }
        },
        expense_records: {
          take: 10,
          orderBy: { date: 'desc' }
        },
        goals: {
          where: { status: 'active' },
          take: 5
        }
      }
    });

    // Get recent chat history for context
    const recentMessages = await prisma.chatMessage.findMany({
      where: {
        user_id: userId,
        session_id: currentSessionId
      },
      orderBy: { created_at: 'desc' },
      take: 10
    });

    // Prepare context for AI
    const financialContext = {
      user: {
        income_range: user?.income_range,
        occupation: user?.occupation,
        dependents: user?.dependents
      },
      recentIncome: user?.income_records || [],
      recentExpenses: user?.expense_records || [],
      activeGoals: user?.goals || [],
      chatHistory: recentMessages.reverse()
    };

    // Call AI service (placeholder - replace with actual AI API)
    const aiResponse = await generateAIResponse(message, financialContext);

    // Save AI response
    await prisma.chatMessage.create({
      data: {
        user_id: userId,
        session_id: currentSessionId,
        role: 'assistant',
        message_text: aiResponse,
      }
    });

    res.json({
      message: aiResponse,
      session_id: currentSessionId
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid input', details: error.errors });
    }
    
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getChatHistory = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const { session_id } = req.query;

    const messages = await prisma.chatMessage.findMany({
      where: {
        user_id: userId,
        ...(session_id && { session_id: session_id as string })
      },
      orderBy: { created_at: 'asc' },
      take: 50
    });

    res.json({ messages });
  } catch (error) {
    console.error('Get chat history error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Placeholder AI response function - replace with actual AI API integration
async function generateAIResponse(message: string, context: any): Promise<string> {
  // This is a placeholder implementation
  // In production, you would integrate with Claude API, OpenAI, or other AI service
  
  const lowerMessage = message.toLowerCase();
  
  // Simple rule-based responses for demo purposes
  if (lowerMessage.includes('tabung') || lowerMessage.includes('saving')) {
    return `Berdasarkan data keuangan Anda, saya melihat bahwa tingkat tabungan Anda saat ini ${context.recentIncome.length > 0 ? 'perlu ditingkatkan' : 'belum ada data'}. Saya sarankan untuk mengalokasikan minimal 20% dari pendapatan bulanan untuk tabungan. Apakah Anda ingin saya bantu membuat rencana tabungan yang lebih detail?`;
  }
  
  if (lowerMessage.includes('investasi') || lowerMessage.includes('invest')) {
    return `Investasi adalah cara yang baik untuk mengembangkan kekayaan jangka panjang. Berdasarkan profil Anda, saya sarankan untuk memulai dengan investasi yang aman seperti reksadana atau deposito. Sebelum berinvestasi, pastikan Anda sudah memiliki dana darurat minimal 3-6 bulan pengeluaran. Apakah Anda ingin tahu lebih lanjut tentang jenis investasi yang sesuai dengan profil risiko Anda?`;
  }
  
  if (lowerMessage.includes('budget') || lowerMessage.includes('anggaran')) {
    return `Untuk membuat anggaran yang efektif, saya sarankan menggunakan metode 50-30-20: 50% untuk kebutuhan pokok, 30% untuk keinginan, dan 20% untuk tabungan/investasi. Berdasarkan data pengeluaran Anda, saya melihat beberapa kategori yang bisa dioptimalkan. Apakah Anda ingin saya bantu menganalisis pengeluaran Anda lebih detail?`;
  }
  
  if (lowerMessage.includes('utang') || lowerMessage.includes('debt')) {
    return `Manajemen utang yang baik adalah kunci kesehatan finansial. Jika Anda memiliki utang, prioritaskan untuk melunasi yang memiliki bunga tertinggi terlebih dahulu (metode avalanche) atau yang nominalnya terkecil (metode snowball). Apakah Anda memiliki utang yang ingin didiskusikan strategi pelunasannya?`;
  }
  
  if (lowerMessage.includes('pensiun') || lowerMessage.includes('retirement')) {
    return `Perencanaan pensiun sangat penting untuk masa depan yang nyaman. Berdasarkan usia dan penghasilan Anda, saya sarankan untuk mulai menyisihkan minimal 10-15% dari pendapatan untuk dana pensiun. Semakin muda Anda mulai, semakin besar manfaat compound interest yang akan Anda dapatkan. Apakah Anda ingin saya bantu menghitung kebutuhan dana pensiun Anda?`;
  }
  
  // Default response
  return `Terima kasih atas pertanyaan Anda. Sebagai AI financial advisor, saya siap membantu Anda dengan berbagai topik keuangan seperti budgeting, investasi, tabungan, manajemen utang, dan perencanaan pensiun. Silakan ajukan pertanyaan yang lebih spesifik, dan saya akan memberikan saran yang disesuaikan dengan kondisi keuangan Anda.`;
}
