# MERN Stack Azure Deployment Guide

This document provides detailed instructions for deploying your MERN application to Microsoft Azure.

## Prerequisites

- Microsoft Azure account (create at https://azure.microsoft.com/)
- MongoDB Atlas account (create at https://www.mongodb.com/cloud/atlas)
- Node.js installed locally
- Git installed and configured
- Azure CLI (optional but recommended)

## Step-by-Step Deployment Guide

### Phase 1: Prepare Your Application

#### 1.1 Set Up MongoDB Atlas

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up or log in to your account
3. Create a new cluster:
   - Click "Create" → "Shared Tier" (free option)
   - Choose your preferred region
   - Click "Create Cluster"
4. Configure Network Access:
   - Go to "Network Access" → "Add IP Address"
   - Add `0.0.0.0/0` to allow Azure connections
5. Create a Database User:
   - Go to "Database Access" → "Add New Database User"
   - Set username and password
   - Save credentials securely
6. Get your connection string:
   - Click "Connect" on your cluster
   - Select "Connect your application"
   - Copy the connection string (it will be something like `mongodb+srv://user:password@cluster.mongodb.net/dbname`)

#### 1.2 Prepare Your Application

```bash
# Build the React frontend
npm run build

# Test locally first
npm start
```

Visit http://localhost:5000 to ensure the application works correctly.

### Phase 2: Create Azure Resources

#### 2.1 Create a Resource Group

```bash
# Using Azure CLI
az group create --name mern-app-rg --location eastus
```

Or via Azure Portal:

1. Click "Create a resource"
2. Search for "Resource Group"
3. Fill in the details and create

#### 2.2 Create an App Service Plan

```bash
# Using Azure CLI
az appservice plan create \
  --name mern-app-plan \
  --resource-group mern-app-rg \
  --sku B1 \
  --is-linux
```

Or via Azure Portal:

1. Go to App Service Plans
2. Click "Create"
3. Fill in the details:
   - Resource Group: mern-app-rg
   - Name: mern-app-plan
   - Operating System: Linux
   - Sku and Size: B1

#### 2.3 Create a Web App

```bash
# Using Azure CLI
az webapp create \
  --name mern-app-production \
  --resource-group mern-app-rg \
  --plan mern-app-plan \
  --runtime "NODE|18.0"
```

Or via Azure Portal:

1. Click "Create a resource" → "Web App"
2. Fill in the details:
   - Subscription: Your subscription
   - Resource Group: mern-app-rg
   - Name: mern-app-production
   - Publish: Code
   - Runtime Stack: Node 18 LTS
   - Operating System: Linux
   - Region: Your preferred region

### Phase 3: Configure Deployment

#### 3.1 Set Up Local Git Deployment

```bash
# Using Azure CLI
az webapp deployment user set \
  --user-name <your-username> \
  --password <your-password>

# Get your Git URL
az webapp deployment source config-local-git \
  --name mern-app-production \
  --resource-group mern-app-rg
```

Or via Azure Portal:

1. Go to your Web App
2. Click Deployment Center
3. Select "Local Git"
4. Click Save
5. Copy the Git clone URL

#### 3.2 Configure Git Remote

```bash
# Initialize git repository if not already done
git init
git add .
git commit -m "Initial commit"

# Add Azure remote
git remote add azure <your-azure-git-url>
```

### Phase 4: Set Environment Variables

1. Go to your Web App in Azure Portal
2. Click **Settings** → **Configuration**
3. Click **New application setting** and add:

```
Name: MONGODB_URI
Value: mongodb+srv://username:password@cluster.mongodb.net/dbname

Name: NODE_ENV
Value: production

Name: JWT_SECRET
Value: your-secret-key-here

Name: PORT
Value: 8080
```

4. Click "Save"

### Phase 5: Deploy Your Application

```bash
# Push your code to Azure
git push azure master

# Monitor deployment
az webapp log tail --name mern-app-production --resource-group mern-app-rg
```

Or via Azure Portal:

1. Go to Deployment Center
2. View deployment status and logs

### Phase 6: Verify Deployment

1. Get your app URL from the Overview section
2. Visit the URL in your browser
3. Test creating users
4. Check the application works correctly

## Troubleshooting

### Deployment Fails

Check logs in Azure Portal:

1. Go to your Web App
2. Click Deployment Center → Logs
3. Look for error messages

### Application Won't Start

1. Check Log Stream:
   - Go to Monitoring → Log stream
   - Look for startup errors

2. Verify environment variables:
   - Go to Configuration
   - Ensure all required variables are set

3. Common issues:
   - Missing MongoDB URI
   - Node.js version mismatch
   - Port not in environment variable

### MongoDB Connection Error

1. Check your MongoDB Atlas:
   - Verify connection string is correct
   - Check network access (IP whitelist)
   - Ensure database user credentials are correct

2. Command to test connection:
   ```bash
   mongosh "mongodb+srv://username:password@cluster.mongodb.net/dbname"
   ```

### Static Files Not Loading

1. Verify React build exists: `client/build/` directory
2. Check server is serving static files correctly
3. Rebuild frontend: `npm run build`
4. Redeploy: `git push azure master`

## Monitoring and Maintenance

### View Application Logs

```bash
# Using Azure CLI
az webapp log tail --name mern-app-production --resource-group mern-app-rg

# Or via Azure Portal
# Go to Monitoring → Log stream
```

### Scale Your Application

If you need more resources:

1. Go to your App Service Plan in Azure Portal
2. Click "Scale up"
3. Choose a higher SKU (B2, B3, S1, etc.)

### Update Your Application

To update your app with new code:

```bash
# Make changes to your code
git add .
git commit -m "Update message"
git push azure master
```

## Cost Estimation

- **B1 Plan**: ~$10/month (good for development/testing)
- **B2 Plan**: ~$50/month (suitable for small production apps)
- **B3 Plan**: ~$100/month (for medium production apps)
- **MongoDB Atlas Shared**: Free or ~$10/month

## Security Best Practices

1. **Never commit .env files** - Use Azure Configuration instead
2. **Use HTTPS** - Azure provides free SSL certificates
3. **Keep dependencies updated** - Run `npm update` regularly
4. **Monitor logs** - Check Application Insights for errors
5. **Use strong JWT secret** - Generate a random secure key

## Next Steps

- Set up Application Insights for monitoring
- Configure custom domain name
- Set up CI/CD pipeline from GitHub
- Enable authentication and authorization
- Configure backup and disaster recovery

## Additional Resources

- Azure Documentation: https://docs.microsoft.com/azure/
- Node.js on Azure: https://docs.microsoft.com/en-us/azure/javascript/
- MongoDB Atlas Guide: https://docs.atlas.mongodb.com/
