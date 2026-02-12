# Quick Start Guide

## 5 Minute Setup

### 1. Install Dependencies

```bash
npm run install-all
```

### 2. Configure Environment Variables

```bash
cd server
cp .env.example .env
# Edit .env and add your MongoDB Atlas connection string
```

### 3. Start Development

```bash
# Terminal 1: Backend
cd server
npm run dev

# Terminal 2: Frontend (in new terminal)
cd client
npm start
```

### 4. Open in Browser

- Visit http://localhost:3000
- Try creating a user

## Environment Variables Template

Copy this to your `server/.env` file and fill in your values:

```env
PORT=5000
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@CLUSTER.mongodb.net/DATABASE_NAME
NODE_ENV=development
JWT_SECRET=your-super-secret-key-change-in-production
```

## Getting Your MongoDB Connection String

1. Go to MongoDB Atlas (https://cloud.mongodb.com/)
2. Click your cluster "Connect"
3. Select "Connect your application"
4. Copy the connection string
5. Replace: `<username>`, `<password>`, `<dbname>`
6. Paste into your `.env` file

## Production Build

```bash
# Build frontend
npm run build

# Start server (will serve built frontend)
npm start
```

Then visit http://localhost:5000

## Deployment to Azure

See [AZURE_DEPLOYMENT_GUIDE.md](./AZURE_DEPLOYMENT_GUIDE.md) for complete instructions.

Quick version:

```bash
# Push to Azure
git push azure master

# View logs
az webapp log tail --name your-app-name --resource-group your-rg
```

## API Endpoints

| Method | Endpoint         | Description         |
| ------ | ---------------- | ------------------- |
| GET    | `/api/health`    | Server health check |
| GET    | `/api/users`     | Get all users       |
| POST   | `/api/users`     | Create user         |
| DELETE | `/api/users/:id` | Delete user         |

## Troubleshooting

**Backend won't start?**

- Ensure MongoDB connection string is correct in `.env`
- Check port 5000 isn't in use: `netstat -ano \| findstr :5000` (Windows)
- Verify .env file exists in server folder

**Frontend won't load?**

- Clear browser cache
- Check http://localhost:3000
- Check console for CORS errors

**MongoDB connection error?**

- Verify connection string in .env
- Check IP is 0.0.0.0/0 in MongoDB Atlas network access
- Test connection string with MongoDB Compass

For more help, see [AZURE_DEPLOYMENT_GUIDE.md](./AZURE_DEPLOYMENT_GUIDE.md) or [README.md](./README.md)
