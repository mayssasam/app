# GitHub Actions Setup for Azure Deployment

To enable automated deployment to Azure using GitHub Actions:

## 1. Get Your Publish Profile

1. Go to your Azure Web App in the portal
2. Click "Get Publish Profile" (top-right)
3. This downloads an XML file with your credentials

## 2. Add Secret to GitHub

1. Go to your GitHub repository
2. Settings → Secrets and variables → Actions
3. Click "New repository secret"
4. Name: `AZURE_PUBLISH_PROFILE`
5. Paste the contents of the XML file you downloaded
6. Click "Add secret"

## 3. Update the Workflow File

Edit `.github/workflows/deploy.yml`:

- Change `mern-app-production` to your actual Azure app name
- Save and commit

## 4. Deploy Automatically

Now every push to `main` or `master` branch will:

1. Build your React frontend
2. Install dependencies
3. Deploy to Azure
4. Monitor the deployment

## Manual Deployment Trigger

To trigger deployment manually:

1. Go to your GitHub repository
2. Actions tab
3. Select "Deploy to Azure" workflow
4. Click "Run workflow"
5. Select branch
6. Click "Run workflow"

## Monitor Deployment

1. Go to Actions tab in GitHub
2. Click on the workflow run
3. View logs in real-time

## Troubleshooting

**Deployment fails with authentication error:**

- Regenerate publish profile in Azure Portal
- Update the `AZURE_PUBLISH_PROFILE` secret

**Build fails:**

- Check `npm run install-all` works locally
- Check `npm run build` works locally
- Review the GitHub Actions logs

**App doesn't start after deployment:**

- Check Azure Portal → Log stream
- Verify environment variables are set
- Check MongoDB Atlas whitelist for Azure IP

## Security Notes

- Never commit the publish profile XML
- Use GitHub Secrets for sensitive data
- Consider using GitHub Environments for multiple deployments
- Rotate credentials periodically
