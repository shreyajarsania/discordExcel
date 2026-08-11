# Discord Expense Tracker Bot

A Discord bot that allows users to track their expenses by mentioning amount, category, and details in Discord messages. The bot stores all expense data in Google Sheets for easy access and analysis.

## Features

- Track expenses directly from Discord
- Categorize expenses with customizable categories
- View expense summaries
- All data stored in Google Sheets for real-time access and easy analysis
- Simple and intuitive command interface

## Setup

### Prerequisites

- [Node.js](https://nodejs.org/) (v16.6.0 or higher)
- A Discord account and server where you have permission to add bots
- A Discord bot application (see below for setup)
- A Google account with access to Google Sheets
- A Google Cloud Platform project with the Google Sheets API enabled

### Discord Bot Setup

1. Go to the [Discord Developer Portal](https://discord.com/developers/applications)
2. Click "New Application" and name your bot
3. Navigate to the "Bot" tab and click "Add Bot"
4. Under "Privileged Gateway Intents", enable:
   - Message Content Intent
   - Server Members Intent
   - Presence Intent
5. Copy the bot token - you'll need it later
6. Navigate to the "OAuth2" tab, then "URL Generator"
7. Select the scopes: `bot` and `applications.commands`
8. Bot permissions: `Send Messages`, `Read Messages/View Channels`, `Embed Links`, `Read Message History`
9. Copy the generated URL and open it in a browser to add the bot to your server

### Installation

1. Clone this repository:

   ```
   git clone https://github.com/yourusername/discord-expense-tracker.git
   cd discord-expense-tracker
   ```

2. Install dependencies:

   ```
   npm install
   ```

3. Set up Google Cloud Platform and Google Sheets:

   a. Go to the [Google Cloud Console](https://console.cloud.google.com/)
   b. Create a new project or select an existing one
   c. Enable the Google Sheets API for your project
   d. Create a service account:

   - Go to "IAM & Admin" > "Service Accounts"
   - Click "Create Service Account"
   - Give it a name and description, then click "Create"
   - Set the role to "Editor" (or a more restrictive role if preferred)
   - Click "Done"
     e. Create and download the service account key:
   - Find your service account in the list
   - Click on the service account name
   - Go to the "Keys" tab
   - Click "Add Key" > "Create new key"
   - Select "JSON" format and click "Create"
   - The key file will be downloaded to your computer
     f. Save this JSON key file in the `credentials` directory as `service-account.json`
     g. Share your Google Sheet with the service account email (found in the JSON file or service account details)
   - Open your Google Sheet
   - Click the "Share" button
   - Add the service account email with Editor access

4. Create a `.env` file in the project root (copy from `.env.example`):

   ```
   DISCORD_BOT_TOKEN=your_discord_bot_token_here
   CLIENT_ID=your_bot_client_id_here
   DEFAULT_CATEGORIES=Food,Transportation,Entertainment,Bills,Shopping,Health,Other

   # Google Sheets Configuration
   GOOGLE_SPREADSHEET_ID=your_google_spreadsheet_id_here
   GOOGLE_SHEET_NAME=Expenses
   GOOGLE_APPLICATION_CREDENTIALS=./credentials/service-account.json
   ```

   The `GOOGLE_SPREADSHEET_ID` can be found in your Google Sheets URL:

   ```
   https://docs.google.com/spreadsheets/d/SPREADSHEET_ID_HERE/edit
   ```

5. Start the bot:
   ```
   npm start
   ```

## Usage

The bot responds to the following commands in your Discord server:

### Adding an expense

```
!expense [amount] [category] [details]
```

Example:

```
!expense 25.99 food lunch with colleagues
```

### Viewing your expense summary

```
!summary
```

This will display:

- Total expenses
- Number of expense entries
- Breakdown by category with percentages

### Help command

```
!help
```

Shows available commands and categories.

## Customization

You can customize the default expense categories by:

1. Editing the `.env` file and changing the `DEFAULT_CATEGORIES` value
2. Editing the categories in `config/config.js` (these will be overridden by the .env file if present)

## Development

Run the bot in development mode with auto-restart:

```
npm run dev
```

## License

MIT

## Author

[Your Name]
