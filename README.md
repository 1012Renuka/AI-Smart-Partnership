# 🤖 AI-Powered Smart Partnership Platform for Social Impact

A comprehensive full-stack web application designed to connect NGOs, CSR Companies, Government Organizations, and Donors using advanced Multi-Agent AI systems. The platform automates partner discovery, proposal generation, and impact evaluation to maximize social good.

##  Features

- **AI-Powered Partner Matching**: Intelligent algorithm that analyzes organization focus areas and types to suggest highly compatible partners.
- **Automated Proposal Generation**: AI drafts professional partnership proposals in seconds.
- **Impact Analytics Dashboard**: Visual tracking of social impact metrics (Lives impacted, funds raised, etc.).
- **Multi-Agent Architecture**: Built on CrewAI principles with specialized agents for workflow, analysis, matching, and evaluation.
- **Secure RESTful API**: FastAPI backend with Swagger documentation.
- **Modern UI/UX**: Responsive React frontend styled with Tailwind CSS.

## ️ Technology Stack

**Frontend:**
- React.js 18 (Vite)
- Tailwind CSS
- React Router DOM

**Backend:**
- Python FastAPI
- SQLAlchemy (SQLite ORM)
- Uvicorn (ASGI Server)

**AI & Architecture:**
- CrewAI (Multi-Agent System Design)
- MCP (Model Context Protocol) Server Integration

##  Project Structure

```text
AI-Smart-Partnership/
├── frontend/          # React.js + Vite + Tailwind CSS
│   ├── src/           # Components and Pages
│   └── public/        # Static assets
├── backend/           # FastAPI + SQLAlchemy
│   └── app/           # Main application, routes, models
── database/          # SQLite Database storage
├── crewai/            # Multi-Agent AI System logic
└── README.md