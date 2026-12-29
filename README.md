# Campus Lost and Found Portal

Full Stack Development MT-2 Practical project.

## Technology
- Frontend: React.js with Vite
- Backend: Node.js and Express.js
- Database: MongoDB Atlas and Mongoose
- API communication: Fetch API

## Features
- Dashboard statistics: total reports, lost, found, open and returned items
- Create lost/found item reports
- Browse all reports
- Search by item name
- Filter by report type, category and status
- View complete item details
- Update status to Claimed or Returned
- Delete item reports

## Folder structure
```text
fsd3-mt2/
├── frontend/
└── backend/
```

## Requirements
Install Node.js (LTS) and have a MongoDB Atlas cluster available.

## Backend setup
1. Open a terminal in the `backend` folder.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Put your MongoDB connection string in `MONGO_URI`. Use database name `CampusLostFoundDB`.
5. Run `npm run dev`.

Backend runs at `http://localhost:5000`.

## Frontend setup
1. Open another terminal in the `frontend` folder.
2. Run `npm install`.
3. Copy `.env.example` to `.env` (optional for local defaults).
4. Run `npm run dev`.
5. Open the local URL printed by Vite, usually `http://localhost:5173`.

## REST API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/items` | Create item report |
| GET | `/api/items` | Get all reports; supports `search`, `reportType`, `category`, `status` query parameters |
| GET | `/api/items/:id` | Get one report |
| PUT | `/api/items/:id` | Update report fields or status |
| DELETE | `/api/items/:id` | Delete report |
| GET | `/api/dashboard` | Get dashboard statistics |

## Example item JSON
```json
{
  "itemName": "Black wallet",
  "description": "Black leather wallet with student card inside",
  "reportType": "Lost",
  "category": "Accessories",
  "location": "Central Library",
  "reportDate": "2026-12-29",
  "studentName": "Student Name",
  "rollNumber": "Your Roll Number",
  "contactEmail": "student@example.com"
}
```

New item reports receive status `Open` automatically.

## GitHub submission
Create a GitHub repository named `fsd3-mt2`, then push the complete project root containing both `frontend` and `backend` folders and this README.

Do not upload `.env`, `node_modules`, database credentials, or other secrets. The backend `.gitignore` excludes `.env` and `node_modules`; keep all secrets local.

## Student
Aniruddh Vashishtha  
CSE : 13  
Roll No. : 2500320100196  
ABES Engineering College
