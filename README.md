# QuickShow FullStack

A modern full-stack movie booking application built with React, Express, and MongoDB. This project is now **cross-platform compatible** and works seamlessly on Windows, macOS, and Linux.

## 🚀 Quick Start

### Windows Users

1. **Quick Setup**: Double-click `install-deps.bat` then `start-dev.bat`
2. **PowerShell**: Right-click `install-deps.ps1` and `start-dev.ps1` → "Run with PowerShell"
3. **Command Line**: Run `npm run install:all` then `npm run dev:win`

### macOS/Linux Users

```bash
npm run install:all
npm run dev
```

## 📋 Prerequisites

- **Node.js** (v18 or higher)
- **MongoDB** (local or cloud)
- **Git** (optional)

## 🛠️ Installation

### Cross-Platform (Recommended)

```bash
# Install all dependencies
npm run install:all

# Start development servers
npm run dev:win  # Windows optimized
npm run dev      # macOS/Linux
```

### Manual Installation

```bash
# Root dependencies
npm install

# Client dependencies
cd client && npm install && cd ..

# Server dependencies
cd server && npm install && cd ..
```

## 🎯 Available Scripts

### Root Level

- `npm run install:all` - Install all dependencies
- `npm run dev` - Start development (macOS/Linux)
- `npm run dev:win` - Start development (Windows optimized)
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run clean` - Clean node_modules and dist folders

### Windows Batch Scripts

- `start-dev.bat` - Start development environment
- `install-deps.bat` - Install all dependencies
- `build-prod.bat` - Build for production
- `start-prod.bat` - Start production server

### PowerShell Scripts

- `start-dev.ps1` - Start development environment
- `install-deps.ps1` - Install all dependencies

## 🌐 Platform-Specific Features

### Windows

- Batch scripts for easy setup
- PowerShell scripts as alternative
- Windows-optimized npm scripts
- Host binding for network access

### macOS/Linux

- Standard Unix commands
- Shell script compatibility
- Native development experience

## 📁 Project Structure

```
QuickShow-FullStack/
├── client/                 # React frontend (Vite)
├── server/                 # Express backend
├── package.json           # Root package.json
├── start-dev.bat          # Windows development starter
├── install-deps.bat       # Windows dependency installer
├── start-dev.ps1          # PowerShell development starter
├── install-deps.ps1       # PowerShell dependency installer
├── build-prod.bat         # Windows production builder
├── start-prod.bat         # Windows production starter
├── WINDOWS_SETUP.md       # Detailed Windows setup guide
└── README.md              # This file
```

## 🔧 Environment Setup

Create a `.env` file in the `server` directory:

```env
MONGODB_URI=mongodb://localhost:27017
CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

## 🚀 Development

### Start Development Servers

```bash
# Cross-platform
npm run dev:win  # Windows
npm run dev      # macOS/Linux

# Or start individually
cd client && npm run dev:win  # Windows
cd client && npm run dev      # macOS/Linux

cd server && npm run dev:win  # Windows
cd server && npm run dev      # macOS/Linux
```

### Access the Application

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3000

## 🏗️ Building for Production

```bash
# Cross-platform build
npm run build:win  # Windows
npm run build      # macOS/Linux

# Start production server
npm run start:win  # Windows
npm run start      # macOS/Linux
```

## 🐛 Troubleshooting

### Windows Issues

- See [WINDOWS_SETUP.md](./WINDOWS_SETUP.md) for detailed troubleshooting
- Ensure PowerShell execution policy allows scripts
- Check Windows Firewall settings
- Verify MongoDB service is running

### General Issues

- Ensure Node.js v18+ is installed
- Check MongoDB connection
- Verify all environment variables are set
- Clear node_modules and reinstall if needed

## 📚 Documentation

- [Windows Setup Guide](./WINDOWS_SETUP.md) - Detailed Windows installation and setup
- [Client README](./client/README.md) - Frontend documentation
- [Server Documentation](./server/) - Backend API documentation

## 🤝 Contributing

This project is now cross-platform compatible. When contributing:

- Test on both Windows and Unix-like systems
- Use cross-platform npm scripts
- Follow the established file structure
- Update documentation for platform-specific features

## 📄 License

ISC License - see LICENSE file for details
