#!/bin/bash

# Azure deployment script
# This script will be executed during the deployment process

echo "Installing dependencies..."
npm run install-all

echo "Building React frontend..."
npm run build

echo "Verifying server dependencies..."
cd server
npm ls express
cd ..

echo "Deployment script completed."
