# SmartSpend – Supabase Connected Expense Tracker

## 1. Project Title

**SmartSpend – Supabase Connected Expense Tracker**

A web-based personal finance management application developed using HTML5, CSS3, JavaScript and Supabase.

## 2. Project Description

SmartSpend is a responsive web application designed to help users manage personal finances. Users can record income and expenses, monitor their balance, manage monthly budgets and review financial activity.

The application uses Supabase for PostgreSQL database storage and email/password authentication. Row Level Security (RLS) is intended to restrict access to each user's own records.

**Live Project:** https://vishnupolamera.github.io/smartspend-1/

## 3. Problem Statement

Managing income and expenses manually can be difficult and time-consuming. Paper records and spreadsheets can lead to missing entries and make it harder to understand monthly spending. SmartSpend provides a centralized web application for recording and reviewing personal financial activity.

## 4. Objectives

- Develop a responsive personal expense tracking application.
- Provide email/password registration and login.
- Store financial transactions in a cloud database.
- Support adding, editing and deleting transactions.
- Calculate balance, income and expenses.
- Support monthly budget management.
- Display monthly income versus expenses.
- Provide transaction search, filtering and CSV export.
- Protect user records with Supabase Row Level Security.

## 5. Project Features

- Email/password sign up and sign in using Supabase Auth.
- User-specific transactions stored in Supabase PostgreSQL.
- Row Level Security for user data protection.
- Add, edit and delete income and expense records.
- Dashboard balance, income and expense summaries.
- Monthly income versus expense chart.
- Monthly budget storage in Supabase.
- Search and filter transactions.
- Export transaction data as CSV.
- Responsive interface for desktop, tablet and mobile.

## 6. Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Web page structure |
| CSS3 | Styling and responsive layout |
| JavaScript | Application logic and interactions |
| Supabase | Backend-as-a-Service |
| PostgreSQL | Relational database |
| Supabase Auth | User authentication |
| Row Level Security | Database access control |
| GitHub | Source code hosting |
| GitHub Pages | Frontend deployment |

## 7. Frontend Architecture and Technologies

The frontend uses HTML5, CSS3 and JavaScript.

- **HTML5:** dashboard structure, forms and transaction interface.
- **CSS3:** layout, colors, dashboard cards and responsive styling.
- **JavaScript:** authentication calls, database operations, calculations, charts, search, filtering and CSV export.

## 8. Backend Architecture and Technologies

Supabase provides the backend services:

- PostgreSQL database for transaction and budget records.
- Supabase Auth for registration and login.
- Supabase client/API for database operations.
- Row Level Security policies for user-specific access.

Typical workflow:

1. A user signs in through Supabase Auth.
2. The frontend uses the authenticated session for database requests.
3. Supabase applies the configured access policies.
4. PostgreSQL stores or returns the permitted records.
5. The frontend updates the dashboard.

## 9. Supabase Database Integration

The application connects to a Supabase project using its Project URL and public anon/publishable key.

The integration supports authentication and database operations such as inserting, selecting, updating and deleting records. The SQL schema should enable RLS and define policies that restrict records to their owner.

## 10. Database Schema / Tables

The project documentation describes these logical data groups:

### Transactions

Stores income and expense records. Typical fields include a unique record ID, user ID, title/description, amount, type, category and transaction date.

### Monthly Budgets

Stores a user's budget amount for a selected month, associated with that user.

**Important:** Confirm exact table names, column names, data types, constraints and indexes against the actual `supabase_schema.sql` file before submission. The descriptions above are conceptual and do not replace the SQL schema.

## 11. Authentication and Authorization

- Email/password registration through Supabase Auth.
- Email/password login.
- Session-based access to authenticated features.
- Logout functionality.
- Row Level Security policies to restrict access to records owned by the signed-in user.

Do not disable RLS. Never place a Supabase service-role or secret key in browser JavaScript.

## 12. API Endpoints and Documentation

The application uses the Supabase JavaScript client and Supabase's generated REST API.

Common client operations include:

| Purpose | Supabase JavaScript method |
|---|---|
| Register | `supabase.auth.signUp()` |
| Sign in | `supabase.auth.signInWithPassword()` |
| Sign out | `supabase.auth.signOut()` |
| Get session | `supabase.auth.getSession()` |
| Read records | `.select()` |
| Add records | `.insert()` |
| Edit records | `.update()` |
| Delete records | `.delete()` |

The REST API base URL follows this format:

`https://YOUR-PROJECT-REF.supabase.co/rest/v1/`

The actual resource names and request permissions depend on the configured database schema and RLS policies.

Documentation: https://supabase.com/docs/reference/javascript/introduction

## 13. AI Integration Details

SmartSpend is not currently an AI-based project. It uses JavaScript calculations and chart visualizations. No external AI API or machine-learning model is integrated.

## 14. Project Folder Structure

```text
SmartSpend/
├── index.html
├── style.css
├── script.js
├── config.js
├── supabase_schema.sql
├── README.md
└── screenshots/
    ├── dashboard-overview.webp
    ├── sign-in-and-balance-cards.webp
    ├── monthly-overview-and-budget.webp
    └── recent-transactions.webp
```

- `index.html` – dashboard and forms.
- `style.css` – styling and responsive layout.
- `script.js` – authentication and database operations.
- `config.js` – Supabase URL and public key configuration.
- `supabase_schema.sql` – database schema and RLS policies.
- `README.md` – project documentation.
- `screenshots/` – application screenshots.

## 15. Installation and Setup Instructions

1. Clone the repository:

   ```bash
   git clone https://github.com/vishnupolamera/smartspend-1.git
   ```

2. Open the project folder:

   ```bash
   cd smartspend-1
   ```

3. Create a project at https://supabase.com/.

4. In the Supabase Dashboard, open **SQL Editor → New query**.

5. Open `supabase_schema.sql`, copy its SQL and run it.

6. Open **Project Settings → API** (or **Data API**) and copy the Project URL and anon/public or publishable key.

7. Update the placeholders in `config.js`.

8. Run the project using a local development server, or deploy the frontend using GitHub Pages.

9. Register an account. If email confirmation is enabled, confirm the email before signing in.

## 16. Environment Variables Configuration

This project uses a frontend configuration file as described in its setup instructions. Example:

```javascript
const SUPABASE_URL = "YOUR_SUPABASE_PROJECT_URL";
const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_OR_PUBLISHABLE_KEY";
```

Replace these placeholders with the values from your own Supabase project, using the variable names expected by your actual `config.js`.

Only the public anon/publishable key belongs in browser code. Never expose the service-role key or any secret key. RLS must remain enabled and correctly configured.

## 17. Application Screenshots

The following images are screenshots supplied for this project.

### 17.1 Dashboard Overview

![SmartSpend dashboard overview](screenshots/dashboard-overview.webp)

### 17.2 Supabase Sign-in and Balance Summary

![Supabase sign-in and balance summary](screenshots/sign-in-and-balance-cards.webp)

### 17.3 Monthly Overview and Budget

![Monthly overview and budget](screenshots/monthly-overview-and-budget.webp)

### 17.4 Recent Transactions

![Recent transactions](screenshots/recent-transactions.webp)

**Live Application:** https://vishnupolamera.github.io/smartspend-1/

*Screenshot note: The supplied screenshots show the Supabase account as not connected and the displayed totals as ₹0. Connect the configured Supabase project and add sample transactions to capture populated demonstration screenshots.*

## 18. Deployment Details

- **Hosting platform:** GitHub Pages
- **Repository:** https://github.com/vishnupolamera/smartspend-1
- **Live URL:** https://vishnupolamera.github.io/smartspend-1/

GitHub Pages hosts the frontend. Supabase provides the backend database and authentication services.

## 19. Future Enhancements

- Recurring transactions.
- PDF financial reports.
- Savings goals.
- Category-wise analytics.
- Budget alerts and notifications.
- Multiple currency support.
- Optional AI-based spending insights.

## 20. References and Documentation

1. HTML: https://developer.mozilla.org/en-US/docs/Web/HTML
2. CSS: https://developer.mozilla.org/en-US/docs/Web/CSS
3. JavaScript: https://developer.mozilla.org/en-US/docs/Web/JavaScript
4. Supabase: https://supabase.com/docs
5. Supabase JavaScript: https://supabase.com/docs/reference/javascript/introduction
6. PostgreSQL: https://www.postgresql.org/docs/
7. GitHub: https://docs.github.com/
8. GitHub Pages: https://docs.github.com/en/pages

## Project Conclusion

SmartSpend demonstrates a responsive, cloud-connected personal finance tracker using HTML5, CSS3, JavaScript, Supabase Authentication and PostgreSQL. It brings together transaction management, budget tracking, financial summaries and user-specific data access in one web application.
