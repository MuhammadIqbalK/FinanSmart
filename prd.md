# Product Requirements Document (PRD)
## AI Financial Projection System - "FinanSmart AI"

**Version:** 1.0  
**Date:** 20 Oktober 2025  
**Product Owner:** [Nama Anda]  
**Status:** Draft

---

## 1. Executive Summary

FinanSmart AI adalah platform berbasis web yang memanfaatkan kecerdasan buatan untuk memberikan proyeksi keuangan jangka panjang, analisis mendalam, dan edukasi finansial bagi masyarakat Indonesia berpenghasilan rendah hingga menengah. Sistem ini bertujuan mengatasi permasalahan manajemen ekonomi yang buruk dan keterbatasan literasi keuangan dengan menyediakan tools yang mudah digunakan, rekomendasi personal berbasis AI, dan konten edukasi yang diperbarui secara otomatis.

### Key Features
- **AI-Powered Financial Analysis** - Analisis mendalam dengan rekomendasi personal
- **Long-term Financial Projection** - Proyeksi 5-20 tahun dengan scenario planning
- **Intelligent Chatbot** - Interaksi natural language untuk konsultasi finansial
- **Telegram Integration** - Notifikasi dan reminder melalui Telegram Bot
- **Auto-Generated Educational Content** - Blog dengan update harian yang dapat diunduh (.md format)
- **Economic Trend Integration** - Analisis berdasarkan trend ekonomi global dan Indonesia

---

## 2. Problem Statement

### Current Problems
1. **Literasi Keuangan Rendah** - Masyarakat berpenghasilan rendah kesulitan memahami konsep keuangan advance (investasi, asuransi, perencanaan pensiun)
2. **Manajemen Cashflow Buruk** - Tidak ada sistem tracking yang mudah dan memberikan insight actionable
3. **Target Tidak Realistis** - Kesulitan menentukan dan mencapai goals finansial karena kurangnya proyeksi yang akurat
4. **Akses Terbatas ke Financial Advisor** - Layanan konsultasi finansial profesional mahal dan tidak terjangkau
5. **Informasi Tidak Terstruktur** - Informasi finansial tersebar dan tidak disesuaikan dengan kondisi ekonomi real-time

### Impact
- Cycle kemiskinan berkelanjutan karena poor financial decisions
- Tidak ada persiapan dana darurat dan pensiun
- Rentan terhadap utang konsumtif
- Missed opportunities untuk wealth building

---

## 3. Goals & Objectives

### Primary Goals
1. Meningkatkan literasi keuangan masyarakat Indonesia berpenghasilan rendah-menengah
2. Membantu users membuat keputusan finansial yang lebih baik berdasarkan data dan AI insights
3. Menyediakan proyeksi keuangan realistis untuk perencanaan jangka panjang

### Success Metrics (KPIs)
- **User Engagement:** 70% active users (login minimal 2x/minggu) dalam 6 bulan
- **Financial Improvement:** 60% users melaporkan improvement dalam cashflow management dalam 3 bulan
- **Goal Achievement:** 40% users mencapai minimal 1 financial goal dalam 12 bulan
- **Education Completion:** 50% users membaca minimal 10 artikel edukasi per bulan
- **Retention Rate:** 60% user retention setelah 6 bulan
- **AI Accuracy:** 85% accuracy dalam proyeksi finansial (tolerance ±15%)

### Business Objectives
- Acquire 10,000 active users dalam tahun pertama
- Build comprehensive Indonesian financial education database
- Establish partnerships dengan fintech/financial institutions

---

## 4. Target Users & Personas

### Primary Target Audience
- **Lokasi:** Indonesia (seluruh wilayah)
- **Income Range:** Rp 3 juta - Rp 10 juta per bulan
- **Employment:** Pekerja formal, informal, freelance, UMKM owners
- **Age Range:** 22-45 tahun
- **Tech Literacy:** Basic-intermediate (bisa menggunakan smartphone & web browser)

### User Personas

#### Persona 1: "Budi - Fresh Graduate"
- **Age:** 24 tahun
- **Job:** Staff admin, gaji Rp 4.5 juta/bulan
- **Pain Points:** Gaji habis sebelum akhir bulan, tidak tahu cara menabung, belum punya dana darurat
- **Goals:** Punya tabungan minimal 10 juta dalam 2 tahun, beli motor
- **Tech Savvy:** Medium, aktif di sosial media

#### Persona 2: "Sari - Ibu Rumah Tangga UMKM"
- **Age:** 35 tahun
- **Job:** Punya warung online, income Rp 6-8 juta/bulan (fluktuatif)
- **Pain Points:** Cashflow tidak stabil, uang usaha campur dengan uang rumah tangga, bingung prioritas (modal vs tabungan anak)
- **Goals:** Pisahkan keuangan bisnis & personal, dana pendidikan anak, nabung pensiun
- **Tech Savvy:** Low-medium, jarang buka laptop tapi aktif di HP

#### Persona 3: "Doni - Karyawan Senior"
- **Age:** 38 tahun
- **Job:** Supervisor pabrik, gaji Rp 9 juta/bulan + bonus
- **Pain Points:** Punya cicilan rumah & motor, belum punya investasi, khawatir soal pensiun
- **Goals:** Lunasi utang dalam 5 tahun, mulai investasi, persiapan pensiun
- **Tech Savvy:** Medium, familiar dengan aplikasi mobile banking

---

## 5. User Stories & Use Cases

### Epic 1: User Onboarding & Profiling
**US-001:** Sebagai new user, saya ingin melakukan profiling awal (usia, pekerjaan, tanggungan, income range) agar sistem bisa memberikan rekomendasi yang sesuai dengan kondisi saya.

**US-002:** Sebagai user, saya ingin melihat tutorial interaktif saat pertama kali menggunakan aplikasi agar saya paham cara menggunakan semua fitur.

### Epic 2: Income & Expense Management
**US-003:** Sebagai user, saya ingin input pemasukan (gaji, bonus, pendapatan sampingan) secara manual dengan kategori yang jelas.

**US-004:** Sebagai user, saya ingin input pengeluaran harian/bulanan dengan kategorisasi otomatis (makanan, transportasi, tagihan, hiburan, dll).

**US-005:** Sebagai user, saya ingin melihat visualisasi cashflow bulanan dalam bentuk grafik yang mudah dipahami.

**US-006:** Sebagai user, saya ingin mendapat alert ketika pengeluaran melebihi budget yang sudah ditentukan.

### Epic 3: AI-Powered Analysis & Recommendations
**US-007:** Sebagai user, saya ingin AI menganalisis pola keuangan saya dan memberikan insight tentang kebiasaan spending yang perlu diperbaiki.

**US-008:** Sebagai user, saya ingin mendapat rekomendasi AI tentang berapa persen income yang harus dialokasikan untuk saving, investasi, dan daily needs.

**US-009:** Sebagai user, saya ingin AI memberikan personalized action plan untuk mencapai financial goals saya.

**US-010:** Sebagai user, saya ingin AI menjelaskan dampak keputusan finansial tertentu (misal: ambil pinjaman, beli barang mahal) terhadap kondisi keuangan jangka panjang.

### Epic 4: Long-term Financial Projection
**US-011:** Sebagai user, saya ingin melihat proyeksi keuangan untuk 5, 10, dan 20 tahun ke depan berdasarkan kondisi saat ini.

**US-012:** Sebagai user, saya ingin melihat 3 skenario proyeksi (optimis, realistis, pesimis) agar saya bisa prepare untuk berbagai kemungkinan.

**US-013:** Sebagai user, saya ingin proyeksi memperhitungkan faktor ekonomi makro (inflasi, kenaikan harga, pertumbuhan ekonomi) agar lebih akurat.

**US-014:** Sebagai user, saya ingin bisa adjust parameter proyeksi (misal: asumsi kenaikan gaji, perubahan lifestyle) dan langsung melihat dampaknya.

### Epic 5: Goal Setting & Tracking
**US-015:** Sebagai user, saya ingin set multiple financial goals (dana darurat, beli rumah, pendidikan anak, pensiun) dengan timeline dan target amount.

**US-016:** Sebagai user, saya ingin melihat progress bar untuk setiap goal dan estimasi kapan goal bisa tercapai berdasarkan kondisi current.

**US-017:** Sebagai user, saya ingin mendapat rekomendasi AI tentang goal mana yang harus diprioritaskan berdasarkan kondisi finansial saya.

**US-018:** Sebagai user, saya ingin bisa adjust goal settings jika ada perubahan kondisi (misal: dapat bonus, ada pengeluaran mendadak).

### Epic 6: AI Chatbot Consultation
**US-019:** Sebagai user, saya ingin bisa bertanya apapun tentang keuangan ke AI chatbot dengan bahasa natural (Indonesia/English).

**US-020:** Sebagai user, saya ingin chatbot bisa menjelaskan konsep keuangan kompleks (investasi, asuransi, pajak) dengan bahasa sederhana dan contoh relevan.

**US-021:** Sebagai user, saya ingin chatbot bisa memberikan saran spesifik berdasarkan data keuangan saya yang sudah terinput di sistem.

**US-022:** Sebagai user, saya ingin history chat saya tersimpan agar bisa review kembali saran-saran yang pernah diberikan.

### Epic 7: Telegram Bot Integration
**US-023:** Sebagai user, saya ingin connect akun saya dengan Telegram untuk menerima notifikasi.

**US-024:** Sebagai user, saya ingin mendapat daily/weekly reminder untuk input expenses via Telegram.

**US-025:** Sebagai user, saya ingin mendapat alert via Telegram ketika budget hampir habis atau ada unusual spending.

**US-026:** Sebagai user, saya ingin mendapat weekly summary finansial via Telegram.

**US-027:** Sebagai user, saya ingin mendapat notifikasi ketika ada update ekonomi penting (kenaikan BI rate, inflasi, dll) yang bisa impact finansial saya.

### Epic 8: Educational Content
**US-028:** Sebagai user, saya ingin membaca artikel edukasi finansial yang diupdate setiap hari dengan topik yang bervariasi.

**US-029:** Sebagai user, saya ingin konten edukasi disesuaikan dengan level pemahaman saya (beginner, intermediate, advanced).

**US-030:** Sebagai user, saya ingin bisa download artikel dalam format markdown (.md) untuk dibaca offline atau disimpan.

**US-031:** Sebagai user, saya ingin konten edukasi mencakup real-time update tentang kondisi ekonomi Indonesia dan global yang relevan.

**US-032:** Sebagai user, saya ingin ada rekomendasi artikel berdasarkan kondisi finansial dan goals saya.

---

## 6. Feature Requirements

### 6.1 Core Features (MVP - Phase 1)

#### 6.1.1 User Authentication & Profile
**Priority:** P0 (Critical)

**Requirements:**
- Email/phone registration dengan OTP verification
- Secure login dengan password encryption
- User profile management (nama, usia, pekerjaan, tanggungan keluarga, income range)
- Profile completeness indicator untuk encourage full profiling
- Privacy settings & data management

**Acceptance Criteria:**
- User dapat register dan verify dalam < 2 menit
- Password harus minimal 8 karakter dengan kombinasi huruf, angka, symbol
- Profile data dapat diupdate kapan saja
- System harus comply dengan data privacy regulations

---

#### 6.1.2 Financial Dashboard
**Priority:** P0 (Critical)

**Requirements:**
- Overview page dengan key metrics:
  - Total Income (bulan ini)
  - Total Expenses (bulan ini)
  - Net Cashflow
  - Saving Rate (%)
  - Budget Status (on track / over budget)
- Visual charts:
  - Cashflow trend (line chart - 6 bulan terakhir)
  - Expense breakdown by category (pie chart)
  - Income vs Expense comparison (bar chart)
- Quick action buttons (Add Income, Add Expense, Set Goal, Ask AI)
- AI Insight card dengan 2-3 key recommendations

**Acceptance Criteria:**
- Dashboard load time < 2 detik
- Charts harus responsive dan interactive
- Data harus real-time update setiap ada input baru
- Mobile-friendly layout

---

#### 6.1.3 Income & Expense Tracking
**Priority:** P0 (Critical)

**Requirements:**
- **Input Income:**
  - Manual input dengan fields: Amount, Date, Category (Gaji, Bonus, Freelance, Bisnis, Lainnya), Notes
  - Support recurring income (set frequency: monthly, weekly)
  - Income history dengan filtering dan search
  
- **Input Expense:**
  - Manual input dengan fields: Amount, Date, Category, Notes
  - Pre-defined categories: Makanan & Minuman, Transportasi, Tagihan (Listrik, Air, Internet), Kesehatan, Pendidikan, Hiburan, Belanja, Cicilan/Utang, Lainnya
  - Custom category creation
  - Support recurring expenses
  - Expense history dengan filtering dan search
  
- **Budget Management:**
  - Set monthly budget untuk setiap category
  - Real-time budget tracking dengan visual indicator (green/yellow/red)
  - Budget alert ketika mendekati atau melebihi limit

**Acceptance Criteria:**
- Input form harus simple (max 4 fields required)
- Category suggestion based on notes/description
- Data dapat di-edit dan delete dengan confirmation
- Export data ke CSV/Excel

---

#### 6.1.4 AI Financial Analysis Engine
**Priority:** P0 (Critical)

**Requirements:**
- **Spending Pattern Analysis:**
  - Identify unusual spending patterns
  - Detect spending trends (increasing/decreasing per category)
  - Compare spending dengan users serupa (anonymized benchmark)
  
- **Personalized Recommendations:**
  - Budget optimization suggestions
  - Saving opportunities identification
  - Expense reduction recommendations dengan specific actions
  - Income diversification ideas
  
- **Financial Health Score:**
  - Calculate overall financial health (0-100 score)
  - Breakdown by dimensions: Cashflow Management, Saving Habit, Debt Management, Goal Progress
  - Comparison dengan previous months
  - Actionable tips untuk improve score

- **Risk Assessment:**
  - Emergency fund adequacy check
  - Debt-to-income ratio analysis
  - Over-spending risk alerts

**Technical Requirements:**
- AI model harus trained dengan Indonesian financial data
- Response time < 3 detik untuk analysis
- Explainable AI (user harus understand kenapa rekomendasi diberikan)
- Model update quarterly untuk adapt dengan economic changes

**Acceptance Criteria:**
- Analysis accuracy 85%+ validated through user feedback
- Recommendations harus actionable dan specific (bukan generic advice)
- Language: Bahasa Indonesia yang mudah dipahami
- Provide confidence level untuk setiap recommendation

---

#### 6.1.5 Long-term Financial Projection
**Priority:** P0 (Critical)

**Requirements:**
- **Projection Parameters:**
  - Timeframe: 5 tahun, 10 tahun, 20 tahun (selectable)
  - Assumptions input:
    - Current age & retirement age
    - Expected salary growth (% per year)
    - Expected lifestyle changes (marriage, anak, etc)
    - Expected major expenses (beli rumah, pendidikan anak)
  
- **Economic Factors Integration:**
  - Real-time data source: Inflation rate (BPS), BI rate, USD/IDR exchange rate
  - Historical trend analysis
  - Prediction dengan confidence interval
  
- **Scenario Planning:**
  - **Optimistic Scenario:** Above-average salary growth, market returns, low inflation
  - **Realistic Scenario:** Based on current trends dan historical averages
  - **Pessimistic Scenario:** Economic downturn, job loss buffer, high inflation
  
- **Visualization:**
  - Interactive line chart showing wealth accumulation over time
  - Breakdown by: Savings, Investments, Assets, Liabilities
  - Comparison ketiga scenario dalam satu view
  - Milestone markers (retirement age, debt-free, etc)

**Data Sources:**
- Bank Indonesia (BI rate, inflation)
- Badan Pusat Statistik (CPI, economic indicators)
- Yahoo Finance / Alpha Vantage (market data)
- Custom API untuk aggregate dan process data

**Acceptance Criteria:**
- Projection recalculated automatically ketika ada major financial input changes
- User dapat adjust assumptions dan immediately see impact
- Projection harus include disclaimer tentang uncertainty
- Export projection report dalam PDF format

---

#### 6.1.6 Goal Setting & Tracking
**Priority:** P0 (Critical)

**Requirements:**
- **Goal Creation:**
  - Pre-defined goal templates: Dana Darurat, Beli Rumah/Apartemen, Beli Kendaraan, Dana Pendidikan Anak, Dana Pernikahan, Liburan, Pensiun, Lainnya
  - Custom goal creation
  - Input fields: Goal name, Target amount, Target date, Priority (High/Medium/Low), Current savings
  
- **Goal Tracking:**
  - Progress bar dengan percentage completion
  - Amount needed per month untuk reach goal
  - On-track / Behind / Ahead status
  - Automatic adjustment recommendations jika behind schedule
  
- **AI Goal Assistant:**
  - Feasibility analysis (is this goal realistic given current financial situation?)
  - Goal prioritization recommendations
  - Trade-off analysis (if I prioritize goal A, how does it affect goal B?)
  - Alternative strategies untuk faster goal achievement

**Acceptance Criteria:**
- Support multiple goals (minimum 10 goals concurrent)
- Goal progress updated real-time dengan savings allocation
- Notification ketika goal achieved
- Goal history & archive feature

---

#### 6.1.7 AI Chatbot Consultation
**Priority:** P0 (Critical)

**Requirements:**
- **Chat Interface:**
  - Clean, messenger-style UI
  - Support text input (no voice untuk MVP)
  - Typing indicator saat AI processing
  - Message history persistent
  
- **AI Capabilities:**
  - Natural language understanding (Bahasa Indonesia & English)
  - Context-aware responses (mengingat conversation history)
  - Dapat access user's financial data untuk personalized advice
  - Explain complex concepts dengan simple language + examples
  - Provide actionable advice dengan step-by-step guidance
  
- **Topics Covered:**
  - Personal finance basics (budgeting, saving, emergency fund)
  - Investment education (saham, reksadana, obligasi, emas)
  - Insurance (jenis asuransi, pentingnya coverage)
  - Debt management (strategi lunasi utang)
  - Tax basics (PPh 21, NPWP, pelaporan pajak)
  - Retirement planning
  - Specific questions tentang user's financial situation
  
- **Safety & Limitations:**
  - Disclaimer: AI is for educational purposes, not licensed financial advisor
  - Tidak memberikan specific investment recommendations (tidak boleh bilang "beli saham X")
  - Tidak boleh akses atau store sensitive data seperti password, PIN, account numbers
  - Content moderation untuk prevent abuse

**Technical Requirements:**
- LLM: Claude API atau equivalent (GPT-4, Gemini)
- RAG (Retrieval Augmented Generation) dengan knowledge base finansial Indonesia
- Response time < 5 detik
- Fallback mechanism jika API down

**Acceptance Criteria:**
- 90% user queries get relevant responses
- User satisfaction rating 4/5 or higher
- Zero data leak incidents
- Support conversation context up to 20 messages

---

#### 6.1.8 Telegram Bot Integration
**Priority:** P1 (High)

**Requirements:**
- **Bot Setup:**
  - One-time connection via unique token/QR code
  - User dapat disconnect/reconnect kapan saja
  - Support multiple users dengan same Telegram account
  
- **Notification Types:**
  - **Daily Reminder:** "Jangan lupa input pengeluaran hari ini!" (customizable time)
  - **Weekly Summary:** Ringkasan finansial minggu ini (total income, expense, saving)
  - **Budget Alert:** "Anda sudah menggunakan 80% budget Makanan bulan ini"
  - **Goal Progress:** "Selamat! Anda sudah 50% menuju target Dana Darurat"
  - **Economic Update:** "BI rate naik menjadi 6%, ini dampaknya ke keuangan Anda..."
  - **AI Tips:** Daily financial tips & micro-learning
  
- **Notification Settings:**
  - Enable/disable per notification type
  - Set notification frequency (daily, weekly, monthly)
  - Set quiet hours
  - Test notification button

**Technical Requirements:**
- Telegram Bot API integration
- Webhook untuk real-time notification delivery
- Queue system untuk handle bulk notifications
- Rate limiting untuk prevent spam

**Acceptance Criteria:**
- Notification delivery rate 95%+
- Notification received dalam < 1 menit dari trigger event
- User dapat easily mute notifications tanpa disconnect
- No duplicate notifications

---

#### 6.1.9 Educational Content System
**Priority:** P1 (High)

**Requirements:**
- **Content Generation:**
  - AI-powered daily article generation
  - Topics rotation:
    - Personal Finance Basics (30%)
    - Investment & Passive Income (25%)
    - Indonesian Economic Updates (20%)
    - Career & Income Growth (15%)
    - Real-life Case Studies (10%)
  - Article length: 500-1000 words
  - Reading level: B1-B2 (intermediate, accessible untuk general public)
  
- **Content Categories:**
  - 📚 Dasar-dasar Keuangan
  - 💰 Investasi untuk Pemula
  - 🏦 Produk Perbankan
  - 📊 Update Ekonomi
  - 💼 Karir & Penghasilan
  - 🎯 Tips Praktis
  - 📖 Kisah Nyata
  
- **Content Features:**
  - Clean blog-style layout dengan typography yang nyaman dibaca
  - Table of contents untuk artikel panjang
  - Related articles suggestions
  - Reading time estimation
  - Bookmark/save untuk later reading
  - Social sharing (WhatsApp, Twitter, LinkedIn)
  
- **Download Feature:**
  - Export article dalam format Markdown (.md)
  - Include metadata: title, author (AI), date, category
  - Batch download (save multiple articles at once)
  - Offline reading support
  
- **Personalization:**
  - Recommended articles based on user profile & financial goals
  - "Continue reading" section untuk articles in progress
  - Reading history & analytics

**Content Quality Control:**
- Human review untuk sensitive topics (ekonomi makro, regulasi)
- Fact-checking mechanism dengan verified sources
- Regular content audit untuk accuracy dan relevance
- User feedback system (helpful / not helpful)

**Technical Requirements:**
- Content generation: AI (Claude/GPT) dengan custom prompt engineering
- Data sources: Credible Indonesian financial news, BPS, Bank Indonesia, OJK
- Storage: Database dengan full-text search capability
- CDN untuk fast content delivery

**Acceptance Criteria:**
- New article published daily at consistent time (misal: 6 AM WIB)
- Content accuracy 95%+ (verified through expert review)
- Zero plagiarism (original AI-generated content)
- Download success rate 98%+
- Average reading time 3-5 minutes per article

---

### 6.2 Advanced Features (Phase 2)

#### 6.2.1 Investment Simulator
**Priority:** P2 (Medium)

**Requirements:**
- Simulate different investment products:
  - Deposito
  - Reksadana (Pasar Uang, Pendapatan Tetap, Saham, Campuran)
  - Saham
  - Obligasi
  - Emas
- Input parameters: Initial investment, monthly contribution, time horizon
- Show projected returns dengan historical average
- Risk level education untuk setiap produk
- Comparison tool (compare 3 investments side-by-side)

---

#### 6.2.2 Debt Management Optimizer
**Priority:** P2 (Medium)

**Requirements:**
- Input multiple debts (credit card, KTA, mortgage, etc)
- Debt payoff strategies: Snowball method, Avalanche method, Custom
- Calculate debt-free timeline
- Show total interest savings dari different strategies
- Monthly payment recommendations

---

#### 6.2.3 Tax Calculator & Planner
**Priority:** P2 (Medium)

**Requirements:**
- PPh 21 calculator untuk karyawan
- Tax optimization tips (PTKP, deductions)
- Tax filing reminders
- Simple guide: cara lapor pajak online

---

#### 6.2.4 Family Financial Dashboard
**Priority:** P2 (Medium)

**Requirements:**
- Multi-user support (household dengan shared finances)
- Shared goals & expenses tracking
- Individual privacy settings (some data private, some shared)
- Allowance management untuk anak

---

#### 6.2.5 Financial Document Vault
**Priority:** P3 (Low)

**Requirements:**
- Secure storage untuk financial documents (encrypted)
- Document types: Slip gaji, insurance policies, tax reports, loan agreements
- OCR untuk auto-extract data dari documents
- Document expiry reminders

---

## 7. Technical Requirements

### 7.1 Technology Stack

#### Frontend
- **Framework:** React.js 18+ (Vite untuk fast development)
- **Routing:** TanStack Router
- **Data Fetching:** TanStack Query (React Query)
- **Form Management:** TanStack Form
- **UI Library:** Tailwind CSS + shadcn/ui components
- **Charts:** Recharts atau Chart.js
- **State Management:** Zustand (lightweight state)
- **Language:** TypeScript untuk type safety
- **PWA:** 
  - Service Worker dengan Workbox
  - Offline-first strategy
  - App manifest untuk installable
  - Push notifications support
- **Mobile-First Design:**
  - Touch-optimized UI (min 44px tap targets)
  - Bottom navigation untuk easy thumb access
  - Gesture support (swipe, pull-to-refresh)
  - Responsive breakpoints: 375px (mobile) → 768px (tablet) → 1024px (desktop)

#### Backend
- **Framework:** Node.js 20+ dengan Express.js
- **Database ORM:** Prisma (type-safe database access)
- **Database:** PostgreSQL 15+
- **Caching:** Redis untuk session & frequently accessed data
- **Authentication:** JWT + httpOnly cookies
- **API Design:** RESTful API
- **Validation:** Zod (schema validation)
- **Job Queue:** Bull/BullMQ dengan Redis (untuk background tasks & scraping)

#### Monorepo Structure (Turborepo)
```
finansmart-ai/
├── apps/
│   ├── web/                 # React PWA frontend
│   │   ├── src/
│   │   ├── public/
│   │   ├── index.html
│   │   ├── vite.config.ts
│   │   └── package.json
│   ├── api/                 # Express backend
│   │   ├── src/
│   │   │   ├── routes/
│   │   │   ├── controllers/
│   │   │   ├── middleware/
│   │   │   └── services/
│   │   ├── server.ts
│   │   └── package.json
│   └── scraper/            # Web scraping service
│       ├── src/
│       │   ├── scrapers/
│       │   │   ├── bi-scraper.ts
│       │   │   ├── bps-scraper.ts
│       │   │   └── market-scraper.ts
│       │   ├── scheduler.ts
│       │   └── queue.ts
│       └── package.json
├── packages/
│   ├── ui/                 # Shared UI components
│   │   ├── src/
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   └── ...
│   │   └── package.json
│   ├── database/           # Prisma schema & client
│   │   ├── prisma/
│   │   │   └── schema.prisma
│   │   └── package.json
│   ├── types/              # Shared TypeScript types
│   │   ├── src/
│   │   └── package.json
│   ├── config/             # Shared configs (ESLint, TS, etc)
│   └── utils/              # Shared utility functions
├── turbo.json
├── package.json
└── README.md
```

#### AI/ML
- **LLM Provider:** 
  - Primary: Claude API (Anthropic) untuk chatbot
  - Alternative: OpenAI GPT-4 atau Google Gemini
- **RAG Implementation:** LangChain atau LlamaIndex
- **Vector Database:** Pinecone atau Weaviate (untuk knowledge base)
- **ML Framework:** Python (scikit-learn, TensorFlow) untuk custom models

#### External Integrations
- **Telegram Bot:** Telegram Bot API
- **Economic Data (Web Scraping):** 
  - Bank Indonesia (bi.go.id) - BI rate, inflasi, nilai tukar
  - BPS (bps.go.id) - IHK, pertumbuhan ekonomi
  - Investing.com - market data
  - OJK (ojk.go.id) - financial regulations
- **Web Scraping Stack:**
  - Puppeteer / Playwright (untuk dynamic content)
  - Cheerio (untuk HTML parsing)
  - Cron jobs untuk scheduled scraping

#### Infrastructure
- **Monorepo Architecture:** Turborepo
- **Services Structure:**
  - `apps/web` - React frontend (PWA)
  - `apps/api` - Node.js Express backend
  - `apps/scraper` - Web scraping service
  - `packages/ui` - Shared UI components
  - `packages/types` - Shared TypeScript types
  - `packages/database` - Prisma schema & migrations
  - `packages/utils` - Shared utilities
- **Database:** 
  - Database: PostgreSQL

---

### 7.2 Data Architecture

#### Database Schema (Key Tables)

**users**
- id, email, phone, password_hash, full_name, date_of_birth, occupation, income_range, dependents, created_at, updated_at

**financial_profiles**
- user_id, current_assets, current_liabilities, monthly_income, monthly_expenses, risk_tolerance, financial_goals

**income_records**
- id, user_id, amount, category, date, is_recurring, frequency, notes, created_at

**expense_records**
- id, user_id, amount, category, date, is_recurring, frequency, notes, created_at

**budgets**
- id, user_id, category, monthly_limit, alert_threshold, created_at

**goals**
- id, user_id, goal_name, target_amount, target_date, current_savings, priority, status, created_at

**projections**
- id, user_id, scenario_type, timeframe_years, projected_data (JSON), assumptions (JSON), calculated_at

**chat_messages**
- id, user_id, session_id, role (user/assistant), message_text, created_at

**articles**
- id, title, slug, content (markdown), category, reading_time, published_at, author (AI), metadata (JSON)

**telegram_integrations**
- user_id, telegram_user_id, chat_id, is_active, notification_settings (JSON), connected_at

---

### 7.3 Security Requirements

**Authentication & Authorization:**
- Strong password policy enforcement
- JWT with refresh token rotation
- Rate limiting pada login attempts
- Session management dengan automatic timeout

**Data Protection:**
- Encryption at rest (database encryption)
- Encryption in transit (HTTPS/TLS)
- PII (Personally Identifiable Information) hashing
- Regular security audits

**API Security:**
- API key authentication untuk internal services
- CORS configuration
- Input validation & sanitization
- SQL injection prevention (use parameterized queries)
- XSS protection

**Privacy Compliance:**
- GDPR-compliant data handling (meskipun Indonesia, good practice)
- User consent management
- Right to be forgotten (delete account & all data)
- Transparent privacy policy

---

### 7.4 Performance Requirements

**Response Time:**
- Page load: < 2 seconds
- API response: < 500ms (95th percentile)
- AI chatbot: < 5 seconds
- Financial projection calculation: < 3 seconds

**Scalability:**
- Support 10,000 concurrent users
- Database query optimization dengan indexing
- Implement caching strategy (Redis)
- CDN untuk static assets

**Availability:**
- 99.9% uptime (8.76 hours downtime per year max)
- Automated backup (daily)
- Disaster recovery plan
- Health check monitoring

---

### 7.5 Browser & Device Compatibility

**Browsers:**
- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

**Devices (Mobile-First Priority):**
- **Mobile (Primary):** 375px - 767px
  - Optimized untuk one-hand usage
  - Bottom navigation bar
  - Large touch targets (min 44x44px)
  - Gesture-based interactions
- **Tablet:** 768px - 1024px
- **Desktop:** 1024px and above
- Responsive design untuk semua screen sizes

**PWA Features:**
- Installable pada home screen (Android & iOS)
- Offline functionality (cached data, read articles offline)
- Background sync untuk pending data
- Push notifications via service worker
- App-like experience (no browser chrome)
- Splash screen dengan branding
- Fast load time dengan aggressive caching

**Accessibility:**
- WCAG 2.1 Level AA compliance
- Keyboard navigation support
- Screen reader compatibility
- Color contrast ratio minimum 4.5:1
- Touch target minimum 44x44px
- Haptic feedback untuk important actions (mobile)

---

## 8. User Interface & Experience

### 8.1 Design Principles

**Simplicity:**
- Minimalist design, avoid clutter
- Max 3 clicks untuk reach any feature
- Clear visual hierarchy
- Consistent design language

**Clarity:**
- Plain language (avoid jargon)
- Tooltips untuk complex terms
- Visual feedback untuk every action
- Error messages yang helpful (bukan technical error codes)

**Trust:**
- Professional appearance
- Transparent about AI limitations
- Show data sources
- Privacy-first messaging

**Accessibility:**
- High contrast mode
- Font size adjustment
- Icon + text labels
- Loading states & progress indicators

---

### 8.2 Key User Flows

#### Flow 1: New User Onboarding (5-7 minutes)
1. Landing page → Sign up
2. Email/phone verification
3. Welcome screen → "Let's get to know you"
4. Quick prof