#!/bin/bash

# Recruiting Portal - Setup Script
# This script will help you set up the development environment

echo "🚀 Recruiting Portal Setup"
echo "==========================="
echo ""

# Check for Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed."
    echo ""
    echo "Please install Node.js from one of these sources:"
    echo "  - https://nodejs.org/ (official site)"
    echo "  - Using a package manager:"
    echo "    Ubuntu/Debian: sudo apt install nodejs npm"
    echo "    macOS: brew install node"
    echo "    Windows: Download from nodejs.org"
    echo ""
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Dependencies installed successfully!"
    echo ""
    echo "🎉 Setup complete! You can now run:"
    echo ""
    echo "   npm run dev     - Start development server"
    echo "   npm run build   - Build for production"
    echo "   npm run preview - Preview production build"
    echo ""
else
    echo ""
    echo "❌ Failed to install dependencies"
    exit 1
fi