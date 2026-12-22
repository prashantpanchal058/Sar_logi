SAR Logistics — Sales & Operations Dashboard
A sales and operations dashboard with shipment analytics, data-quality reporting, and a lightweight enquiry tracker, built for the SAR Group Engineer Intern take-home assignment.
Features
1. Sales & Operations Dashboard
- KPI cards for total revenue, gross profit, gross-profit percentage, job count, and average invoice-to-payment time.
- Filters for month, zone, branch, salesperson, mode, and direction.
- Zone and branch performance comparisons.
- Salesperson revenue and gross-profit rankings.
- Operational exceptions, including negative-margin shipments, invoices unpaid for more than 60 days, and delivered shipments without an invoice.
2. Data Quality
- Reports detected data-quality issues and representative records.
- Documents whether records are corrected, excluded, or flagged.
- Compares financial totals before and after the selected cleaning rules.
- Explains issues that should be sent back to branches for confirmation.
3. Enquiry Tracker
- Create and track customer enquiries.
- Capture customer/contact details, mode, origin, destination, expected volume, and follow-up date.
- Track stages: New, Quoted, Won, and Lost.
- Identify enquiries due today and overdue.
- Uses browser localStorage for persistence in this take-home implementation.
Tech Stack
- Frontend: React, Vite, React Router, Tailwind CSS, Recharts, Lucide React
- Backend: Python, FastAPI, Pandas, NumPy
- Enquiry persistence: Browser localStorage
Project Structure
sar-logistics-dashboard/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── data/
│   │   └── shipments.csv
│   ├── routes/
│   ├── services/
│   ├── main.py
│   └── requirements.txt
├── README.md
├── AI_LOG.md
└── .gitignore
Adjust this tree if your final repository uses different filenames or folders.
Run Locally
Requirements
- Python 3.10+
- Node.js 18+
- npm
1. Start the backend
cd backend
python -m venv .venv
Activate the virtual environment:

Windows PowerShell
.venv\Scripts\Activate.ps1
macOS / Linux
source .venv/bin/activate
Install dependencies and start FastAPI:
pip install -r requirements.txt
uvicorn main:app --reload
Backend:
- API: http://127.0.0.1:8000
- API documentation: http://127.0.0.1:8000/docs
2. Start the frontend
Open a second terminal:
cd frontend
npm install
Create frontend/.env and set the backend URL:
VITE_API_URL=http://127.0.0.1:8000
Start Vite:
npm run dev
Open the local URL printed by Vite, usually http://localhost:5173.
Data Quality Decisions and Assumptions
The supplied shipment dataset contains shipment/job records. The application should make its data treatment visible rather than silently changing business data.

Document the final implemented rules here after validating them against the supplied CSV. The following are important checks to report:
- Duplicate job identifiers: identify duplicate rows and document which record is retained or whether duplicates are flagged.
- Missing or invalid booking, invoice, and payment dates: flag them; do not invent dates.
- Missing, non-numeric, or negative revenue/cost values: flag for review and explain whether the row is excluded from financial KPIs.
- Unknown currency codes: do not silently treat them as INR. Flag these rows and exclude them from INR totals until a valid conversion rate is confirmed.
- Negative gross profit / negative margin: retain as a business exception unless there is evidence that the source data is invalid.
- Payment duration: calculate only when both invoice and payment dates are valid; flag negative durations for review.
- Delivered jobs without invoices and invoices unpaid for more than 60 days: show as operational exceptions.
Currency conversion
The source data includes a currency field. If the source file or assignment does not provide authoritative exchange rates, any rates used by the application are assumptions, not verified financial rates. List the exact rates and effective date used in the deployed application here. Clearly label converted values as indicative until confirmed by SAR.
Before/after financial totals
The Data Quality page should define exactly:
- which records are included in the “before cleaning” totals;
- which records are excluded or corrected in the “after cleaning” totals;
- how duplicates, invalid financial values, and unknown currencies are handled.
Do not describe the totals as audited or authoritative. Verify the calculation and document the final values from the running application before submission.
Enquiry Data and Login Approach
The current enquiry tracker stores data in the browser's localStorage. This is suitable for demonstrating the workflow, but it is not shared between users, browsers, or devices and is not a production multi-user database.

For a production version, I would add:
- Authentication with a provider such as Clerk or an enterprise identity provider.
- Role-based access for sales representatives, branch managers, and administrators.
- A server-side database such as PostgreSQL.
- API-side authorization and audit history for enquiry changes.
- Validation and access controls for customer contact information.
No login is implemented in this take-home version.
Deployment
A typical deployment setup is:
- Frontend: Vercel
- Backend: Render (or another Python-compatible hosting provider)
Before deploying:
1. Set VITE_API_URL to the public backend URL in the frontend hosting environment.
2. Configure backend CORS to allow the deployed frontend origin.
3. Ensure the shipment CSV is included in the backend deployment at the path expected by the application.
4. Test all API endpoints and dashboard filters using the public frontend URL.
5. Do not commit secrets or local environment files.
Live application: Add deployed URL before submission.

GitHub repository: Add public repository URL before submission.
Known Limitations
- Enquiry records are stored in local browser storage and are not synchronized across users.
- Currency conversion depends on the rates documented above; confirm rates with the business before relying on converted financial values.
- Data-quality rules are decision-support rules. Ambiguous records should be reviewed with the relevant branch rather than silently modified.
- Authentication and production role-based access are not implemented.
If I Had One More Week
I would:
1. Validate cleaning rules and currency assumptions with business stakeholders.
2. Add PostgreSQL persistence and authentication for enquiries.
3. Add role-based permissions and an audit trail.
4. Add automated tests for data cleaning, KPI calculations, filters, and API endpoints.
5. Improve accessibility, mobile layouts, and dashboard export functionality.
6. Add deployment monitoring and structured logging.