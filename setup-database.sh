#!/bin/bash

# FinanSmart AI - Database Setup Script
echo "🗄️  Setting up FinanSmart AI Database..."

# Check if PostgreSQL is available
if command -v psql &> /dev/null; then
    echo "✅ PostgreSQL detected"
    
    # Check if database exists
    DB_EXISTS=$(psql -lqt | cut -d \| -f 1 | grep -w finansmart | wc -l)
    
    if [ $DB_EXISTS -eq 0 ]; then
        echo "📊 Creating PostgreSQL database 'finansmart'..."
        createdb finansmart
        echo "✅ Database 'finansmart' created successfully"
    else
        echo "✅ Database 'finansmart' already exists"
    fi
    
    # Update environment file with PostgreSQL URL
    if [ -f "apps/api/.env" ]; then
        sed -i 's|DATABASE_URL="postgresql://username:password@localhost:5432/finansmart"|DATABASE_URL="postgresql://postgres:password@localhost:5432/finansmart"|g' apps/api/.env
        echo "✅ Updated DATABASE_URL in environment file"
    fi
    
else
    echo "⚠️  PostgreSQL not found, setting up SQLite fallback..."
    
    # Update Prisma schema to use SQLite
    if [ -f "packages/database/prisma/schema.prisma" ]; then
        cp packages/database/prisma/schema.prisma packages/database/prisma/schema.prisma.backup
        sed -i 's/provider = "postgresql"/provider = "sqlite"/g' packages/database/prisma/schema.prisma
        sed -i 's|url      = env("DATABASE_URL")|url      = "file:./dev.db"|g' packages/database/prisma/schema.prisma
        echo "✅ Updated Prisma schema to use SQLite"
    fi
    
    # Update environment file with SQLite URL
    if [ -f "apps/api/.env" ]; then
        sed -i 's|DATABASE_URL="postgresql://.*"|DATABASE_URL="file:./dev.db"|g' apps/api/.env
        echo "✅ Updated DATABASE_URL to SQLite in environment file"
    fi
fi

# Generate Prisma client
echo "🔧 Generating Prisma client..."
cd packages/database
npx prisma generate

# Push database schema
echo "📊 Pushing database schema..."
npx prisma db push

# Seed database with sample data (optional)
echo "🌱 Seeding database with sample data..."
npx prisma db seed 2>/dev/null || echo "ℹ️  No seed script found, skipping..."

cd ../..

echo "✅ Database setup completed!"
echo ""
echo "📋 Next steps:"
echo "  1. Update apps/api/.env with your actual database credentials"
echo "  2. Run 'npm run dev' to start the application"
echo "  3. Visit http://localhost:3000 to access FinanSmart AI"
echo ""
echo "🔧 Database management:"
echo "  - View data: npm run db:studio"
echo "  - Reset database: npx prisma db push --force-reset"
echo "  - Generate client: npm run db:generate"
