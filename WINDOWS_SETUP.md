# Windows Setup Guide for QuickShow FullStack

This guide will help you set up and run the QuickShow FullStack application on Windows.

## Prerequisites

### 1. Install Node.js

- Download Node.js from [https://nodejs.org/](https://nodejs.org/)
- Choose the LTS version (recommended)
- Run the installer and follow the setup wizard
- Verify installation by opening Command Prompt and running:
  ```cmd
  node --version
  npm --version
  ```

### 2. Install Git (Optional but recommended)

- Download Git from [https://git-scm.com/download/win](https://git-scm.com/download/win)
- Run the installer with default settings
- Verify installation:
  ```cmd
  git --version
  ```

### 3. Install MongoDB

- Download MongoDB Community Server from [https://www.mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
- Choose Windows as the platform
- Run the installer and follow the setup wizard
- Start MongoDB service:
  ```cmd
  net start MongoDB
  ```

## Quick Start (Recommended)

### Option 1: Using Batch Scripts

1. Double-click `install-deps.bat` to install all dependencies
2. Double-click `start-dev.bat` to start the development environment

### Option 2: Using PowerShell Scripts

1. Right-click on `install-deps.ps1` and select "Run with PowerShell"
2. Right-click on `start-dev.ps1` and select "Run with PowerShell"

### Option 3: Using Command Line

1. Open Command Prompt or PowerShell in the project directory
2. Run the following commands:
   ```cmd
   npm run install:all
   npm run dev:win
   ```

## Manual Setup

### 1. Install Dependencies

```cmd
# Install root dependencies
npm install

# Install client dependencies
cd client
npm install
cd ..

# Install server dependencies
cd server
npm install
cd ..
```

### 2. Environment Configuration

Create a `.env` file in the `server` directory with the following variables:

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

### 3. Start Development Servers

```cmd
# Start both client and server
npm run dev:win

# Or start them separately:
# Client (in one terminal)
cd client
npm run dev:win

# Server (in another terminal)
cd server
npm run dev:win
```

## Available Scripts

### Root Level Scripts

- `npm run install:all` - Install all dependencies
- `npm run dev` - Start development servers (default)
- `npm run dev:win` - Start development servers (Windows optimized)
- `npm run build` - Build for production
- `npm run build:win` - Build for production (Windows optimized)
- `npm run start` - Start production server
- `npm run start:win` - Start production server (Windows optimized)
- `npm run lint` - Run ESLint
- `npm run clean` - Clean node_modules and dist folders
- `npm run clean:win` - Clean node_modules and dist folders (Windows)

### Client Scripts

- `npm run dev` - Start Vite dev server
- `npm run dev:win` - Start Vite dev server with host binding
- `npm run build` - Build for production
- `npm run build:win` - Build for production (Windows optimized)
- `npm run preview` - Preview production build
- `npm run preview:win` - Preview production build with host binding
- `npm run lint` - Run ESLint

### Server Scripts

- `npm run dev` - Start with nodemon
- `npm run dev:win` - Start with nodemon (Windows optimized)
- `npm start` - Start production server
- `npm run start:win` - Start production server (Windows optimized)

## Troubleshooting

### Common Issues

1. **Port already in use**

   - Change the port in `server.js` (line 17) from 3000 to another port
   - Update the client API calls accordingly

2. **MongoDB connection issues**

   - Ensure MongoDB service is running: `net start MongoDB`
   - Check if MongoDB is running on the default port 27017

3. **Permission issues with PowerShell**

   - Run PowerShell as Administrator
   - Or change execution policy: `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`

4. **Node modules issues**

   - Delete `node_modules` folders and `package-lock.json` files
   - Run `npm run clean:win` to clean everything
   - Run `npm run install:all` to reinstall

5. **Firewall issues**
   - Allow Node.js through Windows Firewall
   - Or disable Windows Firewall temporarily for testing

### Performance Tips

1. **Use Windows Defender exclusions**

   - Add project folder to Windows Defender exclusions
   - This improves build and development performance

2. **Use WSL2 (Optional)**
   - Install Windows Subsystem for Linux
   - Run the project in WSL2 for better performance

## File Structure

```
QuickShow-FullStack/
├── client/                 # React frontend
├── server/                 # Express backend
├── package.json           # Root package.json with cross-platform scripts
├── start-dev.bat          # Windows batch script to start development
├── install-deps.bat       # Windows batch script to install dependencies
├── start-dev.ps1          # PowerShell script to start development
├── install-deps.ps1       # PowerShell script to install dependencies
├── build-prod.bat         # Windows batch script to build for production
├── start-prod.bat         # Windows batch script to start production
└── WINDOWS_SETUP.md       # This file
```

## Support

If you encounter any issues specific to Windows, please check:

1. Node.js and npm versions are up to date
2. All dependencies are properly installed
3. Environment variables are correctly set
4. MongoDB service is running
5. No firewall or antivirus blocking the application
