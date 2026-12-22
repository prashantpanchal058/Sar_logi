AI Usage Log
This file records AI assistance used while building the SAR Logistics take-home assignment. Review and edit the entries so they accurately reflect the prompts and tools you personally used. Do not claim a prompt or validation step that you did not perform.
Prompts Used
1. Project structure and implementation plan
Prompt: "Help me break down this logistics sales and operations dashboard assignment into frontend pages, reusable components, and FastAPI backend modules."

How the output was used: Used as a starting point for organizing the dashboard, data-quality report, enquiry tracker, and API responsibilities. The final implementation and file structure should be checked against the repository.
2. Dashboard UI
Prompt: "Create a React dashboard using Tailwind CSS with KPI cards, filters, zone and branch performance charts, and salesperson rankings."

How the output was used: Used as a UI implementation reference. Components were integrated and should be tested with the actual API responses.
3. Data cleaning and analytics
Prompt: "Help design a Pandas data-cleaning pipeline for shipment records and calculate revenue, cost, gross profit, payment duration, and operational exceptions."

How the output was used: Used to draft data-processing logic. Financial rules, date parsing, duplicate handling, and currency conversion require independent validation against the source dataset.
4. Enquiry tracker
Prompt: "Build a React enquiry tracker with create, search, stage updates, due-today and overdue views, and localStorage persistence."

How the output was used: Used as a starting point for the client-side enquiry workflow. Persistence limitations were documented in the README.
AI Errors / Issues Identified and How They Were Caught
1. Router context error
AI output / issue: The navigation used React Router NavLink, but the rendered application was not inside a <BrowserRouter>. This caused the runtime error: useLocation() may be used only in the context of a <Router> component.

How it was caught: Running the Vite application in the browser produced the React Router stack trace.

Correction: Wrap <App /> in <BrowserRouter> in the application entry point (main.jsx) and ensure there is only one top-level router.
2. Sidebar styling / layout issue
AI output / issue: The first navigation layout appeared as plain links and did not provide a clear sidebar structure. The page also showed horizontal overflow in the browser view.

How it was caught: Visual inspection of the running application showed the links at the top of the page and content extending beyond the viewport.

Correction: Apply explicit sidebar layout and Tailwind styling, then verify the main content offset, responsive behavior, and horizontal overflow at different viewport widths.
3. Data assumptions requiring verification
AI output / issue: Suggested data-cleaning and currency-conversion logic can introduce assumptions that are not specified by the source dataset, such as exchange rates or how ambiguous records should be treated.

How it was caught: Comparing the proposed logic with the assignment requirements and inspecting the dataset fields.

Correction: Treat exchange rates as explicit assumptions unless authoritative rates are supplied; flag unknown currencies and invalid records; verify before/after totals and example issue rows before submission.
Human Verification
Before submission, I will verify:
- KPI totals against independent calculations from the CSV.
- Filters and charts against API responses.
- Every data-quality category and representative example row.
- Enquiry creation, stage changes, deletion, and persistence after refresh.
- The deployed application and README setup instructions.
AI-generated code is a starting point, not proof of correctness. Final decisions, testing, and submitted results must reflect the actual implementation.