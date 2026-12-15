# SplitEasy — Week 1

A responsive, frontend-only shared expense splitter built with React and Vite for the CodGen MERN Full Stack Week 1 brief.

## Features
- Create a group with 2–6 members.
- Add and delete expenses.
- Select who paid for each expense.
- Optional custom participants for each expense; by default, everyone shares it.
- Live total spending, per-person share, paid totals, and balances.
- Saves members and expenses in browser LocalStorage.
- Sample data matches the internship brief: Aman ₹900, Riya ₹300, Karan ₹0; total ₹1,200 and equal share ₹400.
- Responsive layout for desktop, tablet, and mobile.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Tests
```bash
npm test
```

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Import the repository at https://vercel.com/new.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

## Deploy to Netlify
1. Push this folder to GitHub.
2. Import the repository at https://app.netlify.com/start.
3. Build command: `npm run build`.
4. Publish directory: `dist`.
5. Deploy.

## Notes
This is Week 1 frontend-only work. Data is stored in the current browser only. It is not synced between devices or users. Backend/API/database integration is intentionally not included in this week.
