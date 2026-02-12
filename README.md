# MERN Stack Application

A full-stack application built with MongoDB, Express, React, and Node.js (MERN).

## Features

- **MongoDB**: NoSQL database for data storage
- **Express.js**: Backend API framework
- **React**: Frontend user interface
- **Node.js**: JavaScript runtime for the server

## Project Structure

```
mern-app/
├── server/
│   ├── config/        # Database configuration
│   ├── models/        # MongoDB schemas
│   ├── routes/        # API routes
│   ├── index.js       # Server entry point
│   ├── package.json
│   └── .env.example
├── client/
│   ├── public/        # Static files
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── services/    # API service layer
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── package.json       # Root package.json
```

## Prerequisites

- Node.js 18.x or higher
- npm or yarn
- MongoDB Atlas account (for cloud database)
- Microsoft Azure account (for deployment)

## Installation

### 1. Clone or download the project

### 2. Install dependencies

```bash
npm run install-all
```

This command will install dependencies for the root, server, and client folders.

### 3. Set up environment variables

Create a `.env` file in the `server` folder based on `.env.example`:

```bash
cp server/.env.example server/.env
```

Update the `.env` file with your MongoDB Atlas connection string and other settings:

```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_here
```

## Local Development

### Option 1: Run in separate terminals

**Terminal 1 - Start the backend:**

```bash
cd server
npm run dev
```

**Terminal 2 - Start the frontend:**

```bash
cd client
npm start
```

The application will be available at:

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### Option 2: Run the server in production mode

```bash
npm run build
npm start
```

## Build for Production

Build the React frontend:

```bash
npm run build
```

This creates an optimized production build in `client/build/`.

## Deployment to Microsoft Azure

### Step 1: Prepare your MERN app

- [ ] Ensure your MongoDB Atlas cluster is set up
- [ ] Create a `.env` file in the server folder with production environment variables
- [ ] Build the React frontend: `npm run build`
- [ ] Test locally to ensure everything works

### Step 2: Create Microsoft Azure Account

- Sign up at https://azure.microsoft.com/
- Access the Azure Portal

### Step 3: Create an Azure Web App Service

1. In Azure Portal, click "Create a resource"
2. Search for "Web App" and select it
3. Fill in the required details:
   - **Subscription**: Select your subscription
   - **Resource Group**: Create a new one or select existing
   - **Name**: Your app name (e.g., `mern-app-production`)
   - **Publish**: Code
   - **Runtime Stack**: Node 18 LTS
   - **Operating System**: Linux
   - **Region**: Choose closest to your users
   - **App Service Plan**: Create new or select existing (B1 for testing, B2/B3 for production)

4. Click "Review + create" → "Create"

### Step 4: Set Up Deployment Source

1. Go to your Web App → **Deployment Center**
2. Select **Local Git** as the deployment source
3. Click "Save"
4. Get your Git clone URL from the **Deployment Center** page

### Step 5: Deploy Your App

```bash
# Add Azure remote
git remote add azure <your-azure-git-url>

# Push to Azure
git push azure master
```

### Step 6: Configure Environment Variables

1. In your Web App, go to **Settings** → **Configuration**
2. Add application settings for environment variables:
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `NODE_ENV`: `production`
   - `JWT_SECRET`: Your JWT secret key
   - Any other environment variables your app needs
3. Click "Save"

### Step 7: Restart Your Web App

1. Go to your Web App
2. Click **Restart** to apply the new environment variables

### Step 8: Test Your Deployed App

1. Visit your Azure Web App URL (found in the Overview section)
2. Test all functionalities
3. Check the logs if anything doesn't work:
   - Go to **Deployment Center** → **Logs** to see deployment logs
   - Go to **Monitoring** → **Log stream** to see runtime logs

## Troubleshooting

### App not starting

- Check the Log stream in Azure Portal
- Verify environment variables are set correctly
- Ensure MongoDB Atlas cluster is accessible (check IP whitelist)

### MongoDB connection errors

- Verify MongoDB Atlas connection string is correct
- Check that your IP address is whitelisted in MongoDB Atlas
- Ensure the database name in the connection string exists

### Static files not loading

- Verify the React build is in `client/build/`
- Check that the Express server is serving static files from the correct path

### Port issues

- Ensure the backend is listening on the PORT environment variable
- Azure automatically assigns a port; the app should respect `process.env.PORT`

## Environment Variables Reference

| Variable      | Description                          | Example                                              |
| ------------- | ------------------------------------ | ---------------------------------------------------- |
| `PORT`        | Server port (Azure assigns this)     | `8080`                                               |
| `MONGODB_URI` | MongoDB Atlas connection string      | `mongodb+srv://user:pass@cluster.mongodb.net/dbname` |
| `NODE_ENV`    | Environment (development/production) | `production`                                         |
| `JWT_SECRET`  | Secret key for JWT tokens            | `your-secret-key`                                    |

## API Endpoints

### Users API

- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get a specific user
- `POST /api/users` - Create a new user
- `PATCH /api/users/:id` - Update a user
- `DELETE /api/users/:id` - Delete a user

### Health Check

- `GET /api/health` - Check if the server is running

## License

ISC

## Support

For issues or questions, please check the logs in Azure Portal or contact support.
