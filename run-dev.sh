#!/bin/bash
# This script loads Node/npm and runs the drum machine. Use this if "npm" is not found in your terminal.

# Point to nvm’s Node and add it to PATH so "npm" works
export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
NODE_BIN="$NVM_DIR/versions/node/v24.14.0/bin"
if [ -x "$NODE_BIN/npm" ]; then
  export PATH="$NODE_BIN:$PATH"
else
  # Fallback: use whatever node version is installed
  for dir in "$NVM_DIR"/versions/node/v*/bin; do
    if [ -x "$dir/npm" ]; then
      export PATH="$dir:$PATH"
      break
    fi
  done
fi

# Go to this project folder
cd "/Users/camilomattos/Documents/Vibe Coding/Session 2/drummachine"

# Install dependencies if needed, then start the app
npm install && npm run dev
