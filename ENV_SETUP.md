# Quick .env Setup Guide

## Create .env File

1. **Create a file named `.env` in the root directory** (same folder as `package.json`)

2. **Add these two lines** (replace with your actual Supabase values):

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

## Important Notes:

- ✅ The file MUST be named exactly `.env` (not `.env.txt` or `.env.local`)
- ✅ The file MUST be in the root directory (same folder as `package.json`)
- ✅ Variable names MUST start with `VITE_` prefix
- ✅ NO spaces around the `=` sign
- ✅ NO quotes around the values (unless the value itself contains spaces)

## After Creating .env:

1. **Save the file**
2. **STOP your development server** (press Ctrl+C in the terminal)
3. **START it again** with `npm run dev`
4. **Refresh your browser**

## Verify It's Working:

1. Open browser console (F12)
2. You should NOT see the warning: "Supabase URL and Anon Key are not configured"
3. Try submitting the form - it should work now!

## Get Your Supabase Credentials:

1. Go to https://app.supabase.com
2. Select your project
3. Go to Settings → API
4. Copy:
   - **Project URL** → Use for `VITE_SUPABASE_URL`
   - **anon public** key → Use for `VITE_SUPABASE_ANON_KEY`

