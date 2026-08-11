# Google Service Account Credentials Instructions

To make the Google Sheets integration work, you need to:

1. **Create a Google Cloud Project**:

   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select an existing one

2. **Enable the Google Sheets API**:

   - In your project, go to "APIs & Services" > "Library"
   - Search for "Google Sheets API"
   - Enable the API

3. **Create a Service Account**:

   - Go to "IAM & Admin" > "Service Accounts"
   - Click "Create Service Account"
   - Give it a name and description
   - Grant it appropriate roles (at least "Editor" for Sheets)

4. **Generate a Key**:

   - Click on your service account
   - Go to the "Keys" tab
   - Add a key > Create new key
   - Choose JSON format
   - The key file will download automatically

5. **Save the JSON file**:

   - Rename the downloaded file to `service-account.json`
   - Place it in this directory (credentials folder)

6. **Share your Google Sheet**:
   - Open the Google Sheet you specified in your .env file
   - Click the "Share" button
   - Add the service account email (found in the JSON file) with Editor permissions

The `service-account.json` file should be in this format:

```json
{
  "type": "service_account",
  "project_id": "your-project-id",
  "private_key_id": "your-private-key-id",
  "private_key": "-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n",
  "client_email": "your-service-account@your-project-id.iam.gserviceaccount.com",
  "client_id": "your-client-id",
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
  "client_x509_cert_url": "https://www.googleapis.com/robot/v1/metadata/x509/your-service-account%40your-project-id.iam.gserviceaccount.com",
  "universe_domain": "googleapis.com"
}
```

**IMPORTANT: Do not share or commit this JSON file as it contains sensitive credentials!**
