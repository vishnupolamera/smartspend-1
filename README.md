# SmartSpend – Supabase Connected Expense Tracker

Medium-level Web Technology project using HTML5, CSS3, JavaScript and Supabase (PostgreSQL + Authentication).

## Features
- Email/password sign up and sign in using Supabase Auth
- User-specific transactions stored in Supabase PostgreSQL
- Row Level Security (RLS) protects each user's records
- Add, edit and delete income and expense records
- Dashboard balance, income and expense summaries
- Monthly income vs expense chart
- Monthly budget saved in Supabase
- Search/filter transactions and export CSV
- Responsive interface
### project linke=https://vishnupolamera.github.io/smartspend-1/

## Setup (required once)
1. Create a free project at https://supabase.com/.
2. In Supabase Dashboard, open **SQL Editor** → **New query**.
3. Open `supabase_schema.sql` from this project, copy all SQL and run it.
4. In Supabase Dashboard go to **Project Settings → API** (or **Data API**).
5. Copy the **Project URL** and the **anon/public key** (or publishable key).
6. Open `config.js` in a text editor and replace the two placeholder strings:
   - `YOUR-PROJECT-REF` URL with your actual Project URL.
   - `YOUR_SUPABASE_ANON_OR_PUBLISHABLE_KEY` with your anon/public key.
7. Save `config.js`, then open `index.html` in a browser. Internet is required.
8. Create an account with your email and a password of at least 6 characters. If email confirmation is enabled, confirm the email before signing in.

## Important security note
- Use only the Supabase anon/public (publishable) key in `config.js`.
- NEVER put the `service_role` or secret key in browser JavaScript.
- The SQL enables Row Level Security and policies restrict records to the signed-in owner.
- Do not disable RLS for this project.

## Project files
- `index.html` – dashboard and forms
- `style.css` – responsive styling
- `script.js` – Supabase authentication and database operations
- `config.js` – your Supabase project URL and public key
- `supabase_schema.sql` – database tables, indexes and RLS policies

## Run
After configuration, open `index.html` in Chrome, Edge or Firefox. Supabase sync requires internet access.

## Academic description
**Objective:** Build a secure browser-based expense tracker that lets each registered user manage personal income, expenses and monthly budgets using a cloud database.

**Future enhancements:** recurring transactions, PDF reports, savings goals, category analytics and deployment on Netlify/Vercel.
