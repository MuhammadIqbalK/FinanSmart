#!/bin/bash

# FinanSmart AI Setup Script
echo "🚀 Setting up FinanSmart AI..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Setup environment file
if [ ! -f "apps/api/.env" ]; then
    echo "📝 Creating environment file..."
    cp env.template apps/api/.env
    echo "⚠️  Please edit apps/api/.env with your database configuration"
    echo "   - Update DATABASE_URL with your PostgreSQL connection string"
    echo "   - Change JWT_SECRET to a secure random string"
    echo "   - Add your API keys for AI services"
else
    echo "✅ Environment file already exists"
fi

# Setup database
echo "🗄️  Setting up database..."
cd packages/database

# Check if Prisma is installed
if ! command -v npx prisma &> /dev/null; then
    echo "📦 Installing Prisma CLI..."
    npm install -g prisma
fi

# Generate Prisma client
echo "🔧 Generating Prisma client..."
npx prisma generate

# Push database schema
echo "📊 Pushing database schema..."
npx prisma db push

cd ../..

echo "✅ Setup completed!"
echo ""
echo "🎉 FinanSmart AI is ready to run!"
echo ""
echo "To start the application:"
echo "  npm run dev"
echo ""
echo "Or start services individually:"
echo "  Frontend: cd apps/web && npm run dev"
echo "  Backend:  cd apps/api && npm run dev"
echo ""
echo "🌐 Frontend will be available at: http://localhost:3000"
echo "🔧 Backend API will be available at: http://localhost:3001"
echo ""
echo "📚 Don't forget to:"
echo "  1. Configure your database in apps/api/.env"
echo "  2. Run 'npx prisma db push' if you make schema changes"
echo "  3. Check the README.md for detailed usage instructions"
