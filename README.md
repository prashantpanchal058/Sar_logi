# SAR Logistics: Sales & Operations Dashboard

A sales and operations dashboard, a data quality report and a small enquiry tracker, built for the SAR Group Engineer Intern take-home assignment.

- **Live application:** TODO add Vercel URL
- **GitHub repository:** TODO add repository URL

The backend runs on a free hosting plan, so the first load may take about a minute.

## Features

**Dashboard**
- KPI cards: revenue, gross profit, GP %, number of jobs, average days from invoice to payment (INR)
- Filters: month, zone, branch, salesperson, mode, direction
- Zone and branch comparison
- Salesperson ranking by revenue and GP
- Exceptions: negative margin, unpaid for more than 60 days, delivered without invoice

**Data quality**
- Issues found, how they are handled, and their effect on totals

**Enquiry tracker**
- Add enquiries with customer, contact, mode, origin, destination, volume and follow-up date
- Stages: New, Quoted, Won, Lost
- Follow-ups due today and overdue
- Data is saved in browser `localStorage`

## Tech stack

- **Frontend:** React, Vite, React Router, Tailwind CSS, Recharts, Lucide React
- **Backend:** Python, FastAPI, Pandas, NumPy

## Project structure

```
backend/
  requirements.txt
  src/
    main.py
    data/shipments.csv
    routes/dashboard.py
    services/data_cleaning.py
    services/dashboard_analysis.py
frontend/
  package.json
  src/
    components/
    pages/
```

## Run locally

Requires Python 3.10+ and a current Node.js LTS release.

**Backend**

```bash
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1        # Windows PowerShell
# source .venv/bin/activate       # macOS / Linux
pip install -r requirements.txt
uvicorn main:app --app-dir src --reload
```

API: http://127.0.0.1:8000 (docs at `/docs`)

**Frontend** (second terminal)

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```
VITE_API_URL=http://127.0.0.1:8000
```

```bash
npm run dev
```

## Data quality report

The file has 1,530 data rows and 1,500 unique job numbers.

| Issue | Rows | Examples | Handling and reason |
|---|---|---|---|
| Exact duplicate rows | 30 extra | SAR26094, SAR27221, SAR26793 | Remove the extra copy, so jobs are not counted twice |
| Booking dates in MM/DD/YYYY among DD/MM/YYYY | 52 | SAR26099, SAR27352, SAR27200 | Convert. 33 are impossible as DD/MM; 19 would fall before September as DD/MM |
| Invoice date before booking date | 11 | SAR26205, SAR27164, SAR27450 | Flag; the correct date is unknown |
| Mixed currencies (68 USD, 52 AED rows) | 120 | SAR27341 (USD), SAR27127 (AED) | Convert to INR before adding |
| Revenue or cost about 10 times too large | 9 | SAR26703, SAR27487, SAR26691 | Exclude from totals and flag; likely typing errors, not confirmed |
| Salesperson name variants | 34 | `priya nair`, `Rahul  Sharma`, `Priya N`, `Rahul S` | Standardise, so each person appears once |
| Branch under the wrong zone (Pune as North) | 6 | SAR26851, SAR26002, SAR26989 | Correct to West |
| Cancelled jobs with zero values | 105 | SAR27435, SAR26694, SAR27167 | Exclude from KPIs |
| Cancelled jobs that still have values | 10 | SAR26655, SAR26178, SAR27256 | Exclude from KPIs; a cancelled job is not revenue |
| Delivered without invoice date | 18 | SAR26291, SAR27046, SAR27056 | Keep and show as an exception |
| Cost higher than revenue (excluding typing errors) | 15 | SAR27207, SAR26082, SAR26362 | Keep and show as an exception; may be a real loss |

### Effect on headline numbers

**Before cleaning** (all rows added as written, currencies mixed, so not a true INR figure):

- Revenue: 342,963,333.47
- Gross profit: 48,569,072.91

**After cleaning** (duplicates, cancelled jobs and the 9 suspect rows removed; 1,376 jobs), by original currency:

| Currency | Revenue | Gross profit |
|---|---|---|
| INR | 321,827,920.00 | 48,943,730.00 |
| USD | 204,598.79 | 31,502.28 |
| AED | 539,979.64 | 90,180.10 |

**Combined INR total:** TODO revenue and GP from the dashboard with no filters

**Exchange rates used:** TODO 1 USD = ___ INR, 1 AED = ___ INR, as of ___. These are assumptions, not rates supplied by SAR.

### To send back to branches

1. Confirm the 9 unusually large revenue and cost values.
2. Correct the 11 invoices dated before booking.
3. Raise missing invoices for delivered jobs, or explain why none is due.
4. Explain why 10 cancelled jobs still carry revenue and cost.
5. Use one date format, one currency field with an agreed rate, and fixed lists for salesperson, branch and zone.
6. Stop duplicate entry by making the job number unique.

## Key decisions and trade-offs

- **FastAPI with Pandas:** cleaning rules stay in one place on the server.
- **CSV instead of a database:** enough for a fixed 3-month extract, but there is no editing or history.
- **localStorage for enquiries:** quick and needs no accounts, but data stays in one browser.
- **Flag rather than silently change:** uncertain values are reported for the branch to confirm.

## Login approach (not built)

Each salesperson would sign in, for example with Supabase Auth. Every enquiry would store an `owner_id`, and a database row-level security rule would allow a user to read and change only rows where `owner_id` matches their own ID. Managers would get a separate role to see their branch or zone.

In production I would store enquiries in PostgreSQL (for example through Supabase).

## Known limitations

- Enquiries are not shared between users, browsers or devices.
- No login or roles.
- Converted totals depend on the assumed exchange rates.

## With one more week

1. Confirm cleaning rules and exchange rates with the business.
2. Add login and a database for enquiries.
3. Add tests for cleaning, KPIs and filters.
4. Improve mobile layout and add export.

See `AI_LOG.md` for key prompts and where the AI was wrong.