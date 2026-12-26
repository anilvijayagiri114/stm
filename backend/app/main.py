from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from .models import Student
from .data import students

app = FastAPI(
    title="Student Management API",
    description="An API for managing student records.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Welcome to the Student Management API!"}

@app.get("/students", response_model=list[Student])
def get_students():
    return students

@app.get("/students/{student_id}", response_model=Student)
def get_student(student_id: int):
    student = next((s for s in students if s["id"] == student_id), None)
    if student is None:
        raise HTTPException(status_code=404, detail="Student not found")
    return student

@app.get("/students/major/{major}", response_model=list[Student])
def get_students_by_major(major: str):
    return [student for student in students if student["major"] == major]
