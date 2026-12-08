TailorStock – Tailoring Material Library Management System
TailorStock is a web-based inventory management application designed to help tailoring businesses, fashion schools and tailoring workshops manage their materials efficiently.
The system provides tools for managing tailoring materials, organizing categories, monitoring stock levels, recording stock movements, managing suppliers and generating inventory reports.
Features
1. Dashboard
Overview of registered materials.
Total categories and suppliers.
Available stock statistics.
Low-stock and out-of-stock alerts.
Recent stock activities.
Inventory valuation.
2. Material Management
Add new materials.
View registered materials.
Edit material information.
Delete materials.
Search and filter materials.
Monitor material availability.
3. Category Management
Create material categories.
View and edit categories.
Delete unused categories.
Monitor materials assigned to each category.
4. Stock Management
Record incoming materials (Stock In).
Record issued materials (Stock Out).
Automatically update available quantities.
Prevent issuing more materials than available.
Maintain transaction history.
5. Supplier Management
Register suppliers.
Edit supplier information.
View supplier details.
Manage supplier records.
6. Reports
Inventory summary.
Low-stock reports.
Out-of-stock reports.
Stock-in and stock-out history.
Inventory valuation.
Date filtering and printable reports.
Technologies Used
React.js – Frontend development and reusable components.
HTML5 / JSX – Application structure.
CSS3 – Styling and responsive design.
JavaScript (ES6+) – Application logic and functionality.
Vite – Development server and build tool.
localStorage – Client-side data persistence.
ESLint – Code quality and linting.
Project Structure
tailorstock/
├── public/
├── src/
│   ├── components/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   ├── utils/
│   ├── App.jsx
│   ├── index.css
│   └── theme.css
├── index.html
├── package.json
├── vite.config.js
└── README.md

Getting Started
Prerequisites
Make sure you have the following installed:
Node.js
npm
Git
Installation
Clone the repository:
git clone https://github.com/mth-ani/tailorstock.git

Navigate into the project directory:
cd tailorstock

Install dependencies:
npm install

Start the development server:
npm run dev

Open the local development URL displayed in your terminal, usually:
http://localhost:5173/

Available Scripts
Command	Description
npm run dev	Starts the development server
npm run build	Creates a production build
npm run lint	Runs ESLint checks
npm run preview	Previews the production build
Data Storage
TailorStock uses browser localStorage to store application data.
This allows records to remain available after refreshing the browser without requiring a backend server or external database.
Note: Data is stored locally in the browser and is not automatically synchronized between different devices or browsers.
Project Purpose
This project was developed as part of an internship project to demonstrate practical frontend development skills, including:
React component architecture.
State management.
CRUD operations.
Form handling and validation.
JavaScript array manipulation.
Browser storage.
Responsive web design.
Future Improvements
Backend integration.
Database integration.
User authentication and role management.
Cloud-based data synchronization.
Exporting reports to PDF and Excel.
Author
Muhammad Thani Nasir
GitHub: @mth-ani
---
TailorStock – Simplifying Tailoring Material and Inventory Management.