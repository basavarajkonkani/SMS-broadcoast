# 🔄 MongoDB to Supabase Migration Guide

## Prerequisites

1. **Create Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Create new project
   - Note your project URL and anon key

## Step 1: Setup Supabase Database

1. **Run SQL Schema**
   - Open Supabase Dashboard → SQL Editor
   - Copy and paste content from `backend/src/database/schema.sql`
   - Click "Run" to create all tables

## Step 2: Update Environment Variables

```bash
# In backend/.env
DATABASE_TYPE=supabase
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
```

## Step 3: Data Migration (Optional)

If you have existing MongoDB data to migrate:

```javascript
// Run this script to migrate existing data
node backend/src/scripts/migrate-to-supabase.js
```

## Step 4: Test the Migration

1. **Start Backend**
   ```bash
   cd backend
   npm start
   ```

2. **Create Test Admin User**
   ```bash
   node src/scripts/setupSupabaseAdmin.js
   ```

3. **Test Frontend**
   - Login with admin credentials
   - Create groups and contacts
   - Send test SMS
   - Check logs

## Benefits of Supabase

✅ **Real-time subscriptions**
✅ **Built-in authentication**
✅ **Auto-generated APIs**
✅ **PostgreSQL reliability**
✅ **Better performance for complex queries**
✅ **Built-in dashboard**

## Rollback Plan

To rollback to MongoDB:
```bash
# In backend/.env
DATABASE_TYPE=mongodb
```

The system will automatically use MongoDB models.

## Database Comparison

| Feature | MongoDB | Supabase |
|---------|---------|----------|
| Type | NoSQL | PostgreSQL |
| Relationships | Embedded/Referenced | Foreign Keys |
| Queries | MongoDB Query Language | SQL |
| Real-time | Manual setup | Built-in |
| Scaling | Horizontal | Vertical + Horizontal |
| ACID | Limited | Full ACID |