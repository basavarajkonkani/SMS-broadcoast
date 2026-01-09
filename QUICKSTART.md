# Quick Start Guide

Get the SMS Broadcast Platform running in 5 minutes.

## Prerequisites

- Node.js 16+ installed
- MongoDB instance (local or cloud)
- Terminal/Command prompt

## Step 1: Backend Setup (2 minutes)

```bash
# Navigate to backend
cd sms-broadcast-platform/backend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env and set your MONGODB_URI

# Create first admin user
npm run init
# Follow the prompts to create admin

# Start backend server
npm run dev
```

Backend will run on: `http://localhost:5001`

## Step 2: Frontend Setup (2 minutes)

```bash
# Open new terminal
cd sms-broadcast-platform/frontend

# Install dependencies
npm install

# Start frontend
npm run dev
```

Frontend will run on: `http://localhost:3000`

## Step 3: Login & Use (1 minute)

1. Open browser: `http://localhost:3000`
2. Login with credentials you created in `npm run init`
3. Start using the SMS broadcast platform!

## Default SMS Mode

The system runs in **MOCK mode** by default:
- SMS messages are simulated (not actually sent)
- Perfect for testing and development
- All messages show as "delivered"

To enable real SMS:
1. Set `SMS_MODE=PRODUCTION` in `.env`
2. Configure SMS provider in `backend/src/services/smsService.js`
3. Add provider credentials to `.env`

## Common Tasks

### Add Contacts
1. Go to "Contacts" menu
2. Click "Add Contact" (manual)
3. Or import CSV (bulk)

### Create Groups
1. Go to "Groups" menu  
2. Click "Add Group"
3. Organize contacts by purpose

### Send SMS
1. Go to "Send SMS"
2. Write message (480 char limit)
3. Select target groups
4. Preview and send

### View Logs
1. Go to "Logs" menu
2. Track delivery status
3. Monitor SMS usage

## Troubleshooting

**Backend won't start:**
- Check MongoDB connection in `.env`
- Ensure MongoDB is running
- Check port 5001 is not in use

**Frontend won't start:**
- Check port 3000 is not in use
- Ensure backend is running first

**Can't login:**
- Verify you ran `npm run init`
- Check credentials match what you entered
- Check backend console for errors

## Need Help?

See `README.md` for detailed documentation.