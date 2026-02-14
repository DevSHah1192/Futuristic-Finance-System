from fastapi import FastAPI, Request, Form
from fastapi.responses import HTMLResponse, RedirectResponse
from fastapi.templating import Jinja2Templates
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session
from .database import SessionLocal, engine
from . import models

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

app.mount("/static", StaticFiles(directory="app/static"), name="static")

templates = Jinja2Templates(directory="app/templates")


@app.get("/", response_class=HTMLResponse)
def dashboard(request: Request):
    db: Session = SessionLocal()

    records = db.query(models.Expense).all()

    expenses = [r for r in records if r.type == "expense"]
    incomes = [r for r in records if r.type == "income"]

    total_expense = sum(r.amount for r in expenses)
    total_income = sum(r.amount for r in incomes)
    savings = total_income - total_expense

    category_data = {}
    for r in expenses:
        category_data[r.category] = category_data.get(r.category, 0) + r.amount

    db.close()

    return templates.TemplateResponse(
        "index.html",
        {
            "request": request,
            "total_expense": total_expense,
            "total_income": total_income,
            "savings": savings,
            "category_data": category_data
        }
    )


@app.post("/add")
def add_record(
    title: str = Form(...),
    amount: float = Form(...),
    category: str = Form(...),
    type: str = Form(...)
):
    db = SessionLocal()

    new_record = models.Expense(
        title=title,
        amount=amount,
        category=category,
        type=type
    )

    db.add(new_record)
    db.commit()
    db.close()

    return RedirectResponse("/", status_code=303)


@app.get("/history", response_class=HTMLResponse)
def history(request: Request):
    db = SessionLocal()

    records = db.query(models.Expense).order_by(models.Expense.id.desc()).all()

    db.close()

    return templates.TemplateResponse(
        "history.html",
        {
            "request": request,
            "records": records
        }
    )
