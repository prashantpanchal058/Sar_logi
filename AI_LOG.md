# AI Usage Log

AI assistance used while building the SAR Logistics take-home assignment.

## Key prompts

### 1. Project structure and plan
> "Help me break down this logistics sales and operations dashboard assignment into frontend pages, reusable components, and FastAPI backend modules."

**Used for:** organising the dashboard, data quality report, enquiry tracker and API responsibilities.

### 2. Dashboard UI
> "Create a React dashboard using Tailwind CSS with KPI cards, filters, zone and branch performance charts, and salesperson rankings."

**Used for:** a starting point for the UI components, to be connected to the API.

### 3. Data cleaning and analytics
> "Help design a Pandas data-cleaning pipeline for shipment records and calculate revenue, cost, gross profit, payment duration, and operational exceptions."

**Used for:** drafting the data processing logic. Date parsing, duplicates and currency conversion need checking against the CSV.

### 4. Enquiry tracker
> "Build a React enquiry tracker with create, search, stage updates, due-today and overdue views, and localStorage persistence."

**Used for:** the starting point of the enquiry workflow.

## Where the AI got it wrong

### 1. Router context error
- **Problem:** navigation used React Router `NavLink`, but the app was not inside `<BrowserRouter>`.
- **How I noticed:** running the app showed `useLocation() may be used only in the context of a <Router> component`.
- **Fix:** wrapped `<App />` in `<BrowserRouter>` in `main.jsx`.

### 2. Sidebar layout
- **Problem:** the navigation showed as plain links and the page scrolled sideways.
- **How I noticed:** visual check in the browser.
- **Fix:** added a proper sidebar layout with Tailwind classes.

### 3. Invisible "Add Enquiry" button
- **Problem:** the button used `bg-primary`, which produced no background, leaving white text on white.
- **How I noticed:** reviewing a screenshot of the running page.
- **Fix:** replaced it with `bg-blue-600`.

### 4. Assumptions in data cleaning
- **Problem:** suggested cleaning logic can assume things the data does not give, such as exchange rates.
- **How I noticed:** comparing it with the assignment and the CSV columns.
- **Fix:** exchange rates are stated as assumptions, and doubtful records are flagged.