#!/usr/bin/env node

/**
 * Cross-platform development script for QuickShow FullStack
 * Works on Windows, macOS, and Linux
 */

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const isWindows = process.platform === 'win32';
const isMac = process.platform === 'darwin';
const isLinux = process.platform === 'linux';

console.log(`🚀 Starting QuickShow FullStack Development Environment`);
console.log(`📱 Platform: ${process.platform}`);
console.log(`🔧 Node.js: ${process.version}`);
console.log('');

// Check if node_modules exist
const clientNodeModules = path.join(__dirname, 'client', 'node_modules');
const serverNodeModules = path.join(__dirname, 'server', 'node_modules');

if (!fs.existsSync(clientNodeModules) || !fs.existsSync(serverNodeModules)) {
  console.log('📦 Installing dependencies...');
  console.log('');
  
  // Install root dependencies
  if (fs.existsSync(path.join(__dirname, 'package.json'))) {
    console.log('Installing root dependencies...');
    const rootInstall = spawn(isWindows ? 'npm.cmd' : 'npm', ['install'], {
      cwd: __dirname,
      stdio: 'inherit'
    });
    
    rootInstall.on('close', (code) => {
      if (code !== 0) {
        console.error('❌ Failed to install root dependencies');
        process.exit(1);
      }
      installClientDeps();
    });
  } else {
    installClientDeps();
  }
} else {
  startServers();
}

function installClientDeps() {
  console.log('Installing client dependencies...');
  const clientInstall = spawn(isWindows ? 'npm.cmd' : 'npm', ['install'], {
    cwd: path.join(__dirname, 'client'),
    stdio: 'inherit'
  });
  
  clientInstall.on('close', (code) => {
    if (code !== 0) {
      console.error('❌ Failed to install client dependencies');
      process.exit(1);
    }
    installServerDeps();
  });
}

function installServerDeps() {
  console.log('Installing server dependencies...');
  const serverInstall = spawn(isWindows ? 'npm.cmd' : 'npm', ['install'], {
    cwd: path.join(__dirname, 'server'),
    stdio: 'inherit'
  });
  
  serverInstall.on('close', (code) => {
    if (code !== 0) {
      console.error('❌ Failed to install server dependencies');
      process.exit(1);
    }
    console.log('✅ All dependencies installed successfully!');
    console.log('');
    startServers();
  });
}

function startServers() {
  console.log('🎬 Starting development servers...');
  console.log('📱 Frontend: http://localhost:5173');
  console.log('🔧 Backend: http://localhost:3000');
  console.log('');
  console.log('Press Ctrl+C to stop all servers');
  console.log('');

  // Start client server
  const clientArgs = isWindows ? ['run', 'dev:win'] : ['run', 'dev'];
  const clientProcess = spawn(isWindows ? 'npm.cmd' : 'npm', clientArgs, {
    cwd: path.join(__dirname, 'client'),
    stdio: 'inherit'
  });

  // Start server
  const serverArgs = isWindows ? ['run', 'dev:win'] : ['run', 'dev'];
  const serverProcess = spawn(isWindows ? 'npm.cmd' : 'npm', serverArgs, {
    cwd: path.join(__dirname, 'server'),
    stdio: 'inherit'
  });

  // Handle process termination
  process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down servers...');
    clientProcess.kill('SIGINT');
    serverProcess.kill('SIGINT');
    process.exit(0);
  });

  process.on('SIGTERM', () => {
    console.log('\n🛑 Shutting down servers...');
    clientProcess.kill('SIGTERM');
    serverProcess.kill('SIGTERM');
    process.exit(0);
  });

  // Handle process errors
  clientProcess.on('error', (err) => {
    console.error('❌ Client process error:', err);
  });

  serverProcess.on('error', (err) => {
    console.error('❌ Server process error:', err);
  });
}
