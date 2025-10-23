# FinanSmart AI - AI Financial Projection System

FinanSmart AI adalah platform berbasis web yang memanfaatkan kecerdasan buatan untuk memberikan proyeksi keuangan jangka panjang, analisis mendalam, dan edukasi finansial bagi masyarakat Indonesia berpenghasilan rendah hingga menengah.

## 🚀 Features

### Core Features (MVP)
- ✅ **User Authentication** - Register, login, dan profile management
- ✅ **Financial Dashboard** - Overview keuangan dengan AI insights
- ✅ **Income & Expense Tracking** - Input dan tracking pemasukan/pengeluaran
- ✅ **AI Chatbot** - Konsultasi finansial dengan AI assistant
- ✅ **Goal Setting & Tracking** - Set dan track financial goals
- ✅ **PWA Mobile-First** - Progressive Web App dengan offline support
- ✅ **Push Notifications** - Real-time notifications dan reminders
- ✅ **Offline Functionality** - Bekerja tanpa koneksi internet
- 🔄 **Financial Projection** - Proyeksi keuangan jangka panjang (Coming Soon)
- 🔄 **Educational Content** - Blog edukasi finansial (Coming Soon)
- 🔄 **Telegram Integration** - Notifikasi via Telegram Bot (Coming Soon)

## 🛠️ Tech Stack

### Frontend
- **Framework:** Next.js 14+ dengan React 18
- **Styling:** Tailwind CSS
- **State Management:** Zustand
- **Data Fetching:** TanStack Query
- **Charts:** Recharts
- **Language:** TypeScript

### Backend
- **Framework:** Node.js dengan Express.js
- **Database:** PostgreSQL dengan Prisma ORM
- **Authentication:** JWT dengan bcryptjs
- **Validation:** Zod
- **Job Queue:** BullMQ dengan Redis

### Infrastructure
- **Monorepo:** Turborepo
- **Package Manager:** npm
- **Database:** PostgreSQL
- **Cache:** Redis

## 📁 Project Structure

```
finansmart-ai/
├── apps/
│   ├── web/                 # Next.js frontend
│   │   ├── app/            # App router pages
│   │   ├── components/     # React components
│   │   └── package.json
│   ├── api/                # Express.js backend
│   │   ├── src/
│   │   │   ├── controllers/
│   │   │   ├── middleware/
│   │   │   ├── routes/
│   │   │   └── services/
│   │   └── package.json
│   └── scraper/           # Web scraping service
│       ├── src/
│       └── package.json
├── packages/
│   ├── database/          # Prisma schema & client
│   ├── types/            # Shared TypeScript types
│   ├── utils/            # Shared utilities
│   └── eslint-config/    # Shared ESLint configs
├── turbo.json
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 15+
- Redis (optional, for job queues)

### Installation

1. **Clone repository**
```bash
git clone <repository-url>
cd FinanSmart
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
# Copy environment template
cp apps/api/env.example apps/api/.env

# Edit apps/api/.env with your configuration
DATABASE_URL="postgresql://username:password@localhost:5432/finansmart"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
PORT=3001
REDIS_URL="redis://localhost:6379"
```

4. **Setup database**
```bash
# Generate Prisma client
cd packages/database
npx prisma generate

# Run database migrations
npx prisma db push
```

5. **Start development servers**
```bash
# Start all services
npm run dev

# Or start individually:
# Frontend (port 3000)
cd apps/web && npm run dev

# Backend API (port 3001)
cd apps/api && npm run dev

# Scraper service
cd apps/scraper && npm start
```

## 📱 PWA Mobile-First Features

### Progressive Web App (PWA)
- ✅ **Installable** - Install di home screen seperti native app
- ✅ **Offline Support** - Bekerja tanpa koneksi internet
- ✅ **Push Notifications** - Real-time notifications
- ✅ **Background Sync** - Sinkronisasi data saat online
- ✅ **App-like Experience** - Full-screen mode tanpa browser UI
- ✅ **Fast Loading** - Service worker caching untuk performa optimal

### Mobile Optimizations
- ✅ **Touch-Friendly UI** - Minimal 44px touch targets
- ✅ **Bottom Navigation** - Easy thumb access
- ✅ **Swipe Gestures** - Natural mobile interactions
- ✅ **Responsive Design** - Optimized untuk semua screen sizes
- ✅ **Safe Area Support** - Support untuk notch dan rounded corners
- ✅ **Haptic Feedback** - Visual feedback untuk interactions
- ✅ **Dynamic Viewport** - Support untuk mobile browser UI changes

### Offline Capabilities
- ✅ **Cached Pages** - Akses halaman utama tanpa internet
- ✅ **Offline Data Entry** - Input data saat offline, sync saat online
- ✅ **Background Sync** - Otomatis sync saat koneksi tersedia
- ✅ **Offline Indicators** - Visual feedback untuk status koneksi
- ✅ **Graceful Degradation** - Fallback untuk fitur yang membutuhkan internet

## 📱 Usage

### 1. User Registration & Login
- Visit `http://localhost:3000`
- Register dengan email dan password
- Login untuk mengakses dashboard

### 2. Financial Dashboard
- Overview keuangan bulanan
- AI insights dan rekomendasi
- Quick actions untuk input data

### 3. Income & Expense Tracking
- Click "Add Income" atau "Add Expense"
- Input amount, category, date, dan notes
- Support recurring transactions

### 4. AI Chatbot
- Click "Ask AI" untuk membuka chatbot
- Tanyakan pertanyaan seputar keuangan
- Dapatkan saran personal berdasarkan data Anda

### 5. Goal Management
- Click "Set Goal" untuk mengakses goals page
- Create goals dengan templates atau custom
- Track progress dan add savings

### 6. PWA Installation
- **Chrome/Edge:** Click install button di address bar
- **Safari:** Tap Share → Add to Home Screen
- **Mobile:** Install banner akan muncul otomatis
- **Desktop:** Install prompt di browser toolbar

### 7. Offline Usage
- Aplikasi tetap berfungsi tanpa internet
- Data input offline akan tersinkronisasi saat online
- Push notifications tetap aktif
- Background sync otomatis

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Financial
- `GET /api/financial/dashboard` - Get dashboard data
- `POST /api/financial/income` - Add income record
- `POST /api/financial/expense` - Add expense record
- `GET /api/financial/transactions` - Get transaction history

### Chatbot
- `POST /api/chatbot/message` - Send message to AI
- `GET /api/chatbot/history` - Get chat history

### Goals
- `POST /api/goals` - Create goal
- `GET /api/goals` - Get user goals
- `PUT /api/goals/:id` - Update goal
- `DELETE /api/goals/:id` - Delete goal
- `POST /api/goals/:id/savings` - Add savings to goal

## 🗄️ Database Schema

### Key Tables
- **users** - User accounts dan profiles
- **income_records** - Records pemasukan
- **expense_records** - Records pengeluaran
- **goals** - Financial goals
- **chat_messages** - AI chatbot conversations
- **articles** - Educational content
- **telegram_integrations** - Telegram bot connections

## 🔮 Roadmap

### Phase 2 Features
- [ ] Financial Projection Calculator
- [ ] Educational Content System
- [ ] Telegram Bot Integration
- [ ] Investment Simulator
- [ ] Debt Management Optimizer
- [ ] Tax Calculator & Planner

### Phase 3 Features
- [ ] Family Financial Dashboard
- [ ] Financial Document Vault
- [ ] Mobile App (React Native)
- [ ] Advanced AI Analytics
- [ ] Social Features & Community

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support, email support@finansmart.ai or join our Discord community.

---

**FinanSmart AI** - Empowering financial literacy through AI technology 🇮🇩