from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware  # Add this import
from . import routes
from .database import engine, Base

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Smart Partnership Platform",
    description="API for AI-powered partnership matching",
    version="1.0.0"
)

# Add CORS middleware (allow frontend to communicate with backend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:5175",
        "http://localhost:5176",
        "http://localhost:5177",
        "http://localhost:5178",
        "http://localhost:5179",
        "http://localhost:5180",
        "http://localhost:5181",
        "http://localhost:5182",
        "http://localhost:5183",
        "http://localhost:5184",
        "http://localhost:5185",
        "http://localhost:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],  # Allow all HTTP methods (GET, POST, PUT, DELETE, etc.)
    allow_headers=["*"],  # Allow all headers
)

# Include routes
app.include_router(routes.router, prefix="/api")

@app.get("/")
def root():
    return {"message": "AI Smart Partnership API is running!"}

@app.get("/health")
def health():
    return {"status": "healthy"}