# OpsPilot Client Onboarding

**Tagline:** A better first experience. From day one.

OpsPilot Client Onboarding is a complete, interactive B2B SaaS application built with **Next.js (App Router)**, **React**, **Tailwind CSS**, **Lucide React**, and **Recharts** to manage end-to-end client onboarding workflows.

## Features
- **Overview Dashboard**: Real-time KPI cards with sparklines, clickable 7-stage pipeline overview, completion rate donut, recent clients, upcoming tasks, activity feed, and team workload.
- **Client Management & Dedicated Workspace**: Full CRUD, search, filters, sorting, and per-client workspace tabs (Overview, Tasks, Documents, Activity, Internal Notes).
- **Onboarding Pipeline (Kanban)**: 7 stages with drag-and-drop, dropdown stage transitions, stage history, overdue flags, and a Completion Gate requiring all tasks & documents to be completed (or explicit Admin/Manager override with recorded reason).
- **Task & Document Management**: List & Board task views, local demo document upload/preview, approve/reject with reviewer comments, and automatic client progress recalculation.
- **Onboarding Templates**: 5 pre-built templates + custom template creation that auto-generates tasks and document requirements.
- **Automation Studio**: Local deterministic rule-based automation engine with execution logs.
- **Client Portal (Demo)**: Privacy-isolated client-facing view for checking progress, submitting info, and uploading sample documents.
- **Reports & Analytics**: Recharts visualizations, date filters, and CSV export.
- **Team & Settings**: Role-based demo permissions (`Admin`, `Manager`, `Team Member`), JSON backup/restore, and demo data reset.

## Quick Start (Local)
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel
1. Upload this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import your GitHub repository.
3. Click **Deploy** (Next.js is auto-detected, no environment variables required).
