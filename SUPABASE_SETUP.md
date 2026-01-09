# 🚀 Supabase Setup Guide

## Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project"
3. Create new project
4. Choose organization and project name
5. Set database password
6. Select region
7. Click "Create new project"

## Step 2: Get Your Credentials

1. In your Supabase dashboard, go to **Settings** → **API**
2. Copy these values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public key** (starts with `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`)

## Step 3: Update Environment Variables

Edit `backend/.env`:
```bash
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...your-anon-key
```

## Step 4: Run SQL Schema

1. In Supabase dashboard, go to **SQL Editor**
2. Click **New query**
3. Copy the entire content from `backend/src/database/schema.sql`
4. Paste it in the SQL editor
5. Click **Run** to create all tables

## Step 5: Create Admin User

```bash
cd backend
node src/scripts/setupSupabaseAdmin.js
```

## Step 6: Test the System

1. Start backend: `npm start`
2. Start frontend: `npm run dev`
3. Login with: `admin@sms.com` / `admin123`
4. Create groups and contacts
5. Send test SMS

## ✅ Migration Complete!

Your SMS system now uses Supabase instead of MongoDB:
- ✅ PostgreSQL database
- ✅ Real-time capabilities
- ✅ Built-in authentication
- ✅ Auto-generated APIs
- ✅ Better performance

## 🔍 View Your Data

In Supabase dashboard:
1. Go to **Table Editor**
2. View tables: `users`, `groups`, `contacts`, `messages`, `sms_logs`
3. See real-time data updates

## 🆘 Troubleshooting

**Error: Missing Supabase environment variables**
- Make sure you updated `.env` with correct URL and key

**Error: relation "users" does not exist**
- Run the SQL schema in Supabase SQL Editor

**Error: Invalid API key**
- Check your anon key is correct and has no extra spaces