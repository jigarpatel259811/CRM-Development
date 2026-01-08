from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from typing import List, Optional
from datetime import datetime
from bson import ObjectId

from models import (
    UserCreate, UserLogin, User,
    ContactCreate, Contact,
    CompanyCreate, Company,
    OpportunityCreate, Opportunity,
    ActivityCreate, Activity,
    TaskCreate, Task,
    ReportCreate, Report
)
from auth import (
    get_password_hash, verify_password, create_access_token, get_current_user
)

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# ===================== Authentication Routes =====================

@api_router.post("/auth/register")
async def register(user_data: UserCreate):
    # Check if user exists
    existing_user = await db.users.find_one({"email": user_data.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create user
    user_dict = user_data.dict()
    user_dict["password"] = get_password_hash(user_data.password)
    user_dict["avatar"] = f"https://api.dicebear.com/7.x/avataaars/svg?seed={user_data.name}"
    user_dict["createdAt"] = datetime.utcnow()
    user_dict["updatedAt"] = datetime.utcnow()
    
    result = await db.users.insert_one(user_dict)
    user_dict["_id"] = str(result.inserted_id)
    
    # Create token
    token = create_access_token(data={
        "sub": str(result.inserted_id),
        "email": user_data.email,
        "name": user_data.name,
        "role": user_data.role
    })
    
    return {
        "success": True,
        "user": {
            "id": str(result.inserted_id),
            "name": user_data.name,
            "email": user_data.email,
            "role": user_data.role,
            "avatar": user_dict["avatar"]
        },
        "token": token
    }

@api_router.post("/auth/login")
async def login(credentials: UserLogin):
    user = await db.users.find_one({"email": credentials.email})
    if not user or not verify_password(credentials.password, user["password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    token = create_access_token(data={
        "sub": str(user["_id"]),
        "email": user["email"],
        "name": user["name"],
        "role": user["role"]
    })
    
    return {
        "success": True,
        "user": {
            "id": str(user["_id"]),
            "name": user["name"],
            "email": user["email"],
            "role": user["role"],
            "avatar": user.get("avatar")
        },
        "token": token
    }

@api_router.get("/auth/me")
async def get_me(current_user: dict = Depends(get_current_user)):
    user = await db.users.find_one({"_id": ObjectId(current_user["id"])})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    return {
        "id": str(user["_id"]),
        "name": user["name"],
        "email": user["email"],
        "role": user["role"],
        "avatar": user.get("avatar")
    }

# ===================== Contacts Routes =====================

@api_router.get("/contacts")
async def get_contacts(
    search: Optional[str] = None,
    status: Optional[str] = None,
    current_user: dict = Depends(get_current_user)
):
    query = {"userId": current_user["id"]}
    
    if search:
        query["$or"] = [
            {"name": {"$regex": search, "$options": "i"}},
            {"email": {"$regex": search, "$options": "i"}},
            {"company": {"$regex": search, "$options": "i"}}
        ]
    
    if status:
        query["status"] = status
    
    contacts = await db.contacts.find(query).to_list(1000)
    
    return {
        "contacts": [
            {
                "id": str(c["_id"]),
                "name": c["name"],
                "email": c["email"],
                "phone": c.get("phone"),
                "company": c.get("company"),
                "jobTitle": c.get("jobTitle"),
                "address": c.get("address"),
                "status": c["status"],
                "createdAt": c["createdAt"].isoformat() if isinstance(c["createdAt"], datetime) else c["createdAt"],
                "lastContact": c["lastContact"].isoformat() if isinstance(c["lastContact"], datetime) else c["lastContact"]
            }
            for c in contacts
        ],
        "total": len(contacts)
    }

@api_router.post("/contacts")
async def create_contact(
    contact_data: ContactCreate,
    current_user: dict = Depends(get_current_user)
):
    contact_dict = contact_data.dict()
    contact_dict["userId"] = current_user["id"]
    contact_dict["status"] = "Active"
    contact_dict["createdAt"] = datetime.utcnow()
    contact_dict["lastContact"] = datetime.utcnow()
    contact_dict["updatedAt"] = datetime.utcnow()
    
    result = await db.contacts.insert_one(contact_dict)
    contact_dict["_id"] = str(result.inserted_id)
    
    return {
        "success": True,
        "contact": {
            "id": str(result.inserted_id),
            **contact_data.dict(),
            "status": "Active",
            "createdAt": contact_dict["createdAt"].isoformat(),
            "lastContact": contact_dict["lastContact"].isoformat()
        }
    }

@api_router.put("/contacts/{contact_id}")
async def update_contact(
    contact_id: str,
    contact_data: ContactCreate,
    current_user: dict = Depends(get_current_user)
):
    contact_dict = contact_data.dict()
    contact_dict["updatedAt"] = datetime.utcnow()
    
    result = await db.contacts.update_one(
        {"_id": ObjectId(contact_id), "userId": current_user["id"]},
        {"$set": contact_dict}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Contact not found")
    
    return {"success": True, "contact": {**contact_data.dict(), "id": contact_id}}

@api_router.delete("/contacts/{contact_id}")
async def delete_contact(
    contact_id: str,
    current_user: dict = Depends(get_current_user)
):
    result = await db.contacts.delete_one(
        {"_id": ObjectId(contact_id), "userId": current_user["id"]}
    )
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Contact not found")
    
    return {"success": True, "message": "Contact deleted"}

# ===================== Companies Routes =====================

@api_router.get("/companies")
async def get_companies(
    search: Optional[str] = None,
    current_user: dict = Depends(get_current_user)
):
    query = {"userId": current_user["id"]}
    
    if search:
        query["$or"] = [
            {"name": {"$regex": search, "$options": "i"}},
            {"industry": {"$regex": search, "$options": "i"}}
        ]
    
    companies = await db.companies.find(query).to_list(1000)
    
    # Count contacts and deals for each company
    result_companies = []
    for c in companies:
        contacts_count = await db.contacts.count_documents({"company": c["name"], "userId": current_user["id"]})
        deals_count = await db.opportunities.count_documents({"company": c["name"], "userId": current_user["id"]})
        
        result_companies.append({
            "id": str(c["_id"]),
            "name": c["name"],
            "industry": c.get("industry"),
            "website": c.get("website"),
            "phone": c.get("phone"),
            "address": c.get("address"),
            "employees": c.get("employees"),
            "revenue": c.get("revenue"),
            "contacts": contacts_count,
            "deals": deals_count
        })
    
    return {"companies": result_companies, "total": len(result_companies)}

@api_router.post("/companies")
async def create_company(
    company_data: CompanyCreate,
    current_user: dict = Depends(get_current_user)
):
    company_dict = company_data.dict()
    company_dict["userId"] = current_user["id"]
    company_dict["createdAt"] = datetime.utcnow()
    company_dict["updatedAt"] = datetime.utcnow()
    
    result = await db.companies.insert_one(company_dict)
    
    return {
        "success": True,
        "company": {
            "id": str(result.inserted_id),
            **company_data.dict(),
            "contacts": 0,
            "deals": 0
        }
    }

@api_router.put("/companies/{company_id}")
async def update_company(
    company_id: str,
    company_data: CompanyCreate,
    current_user: dict = Depends(get_current_user)
):
    company_dict = company_data.dict()
    company_dict["updatedAt"] = datetime.utcnow()
    
    result = await db.companies.update_one(
        {"_id": ObjectId(company_id), "userId": current_user["id"]},
        {"$set": company_dict}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Company not found")
    
    return {"success": True, "company": {**company_data.dict(), "id": company_id}}

@api_router.delete("/companies/{company_id}")
async def delete_company(
    company_id: str,
    current_user: dict = Depends(get_current_user)
):
    result = await db.companies.delete_one(
        {"_id": ObjectId(company_id), "userId": current_user["id"]}
    )
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Company not found")
    
    return {"success": True, "message": "Company deleted"}

# ===================== Opportunities Routes =====================

@api_router.get("/opportunities")
async def get_opportunities(
    stage: Optional[str] = None,
    current_user: dict = Depends(get_current_user)
):
    query = {"userId": current_user["id"]}
    
    if stage:
        query["stage"] = stage
    
    opportunities = await db.opportunities.find(query).to_list(1000)
    
    pipeline_value = sum([o["amount"] for o in opportunities])
    
    return {
        "opportunities": [
            {
                "id": str(o["_id"]),
                "title": o["title"],
                "company": o["company"],
                "amount": o["amount"],
                "stage": o["stage"],
                "probability": o["probability"],
                "closeDate": o["closeDate"],
                "owner": o["owner"],
                "contact": o.get("contact")
            }
            for o in opportunities
        ],
        "total": len(opportunities),
        "pipelineValue": pipeline_value
    }

@api_router.post("/opportunities")
async def create_opportunity(
    opportunity_data: OpportunityCreate,
    current_user: dict = Depends(get_current_user)
):
    opportunity_dict = opportunity_data.dict()
    opportunity_dict["userId"] = current_user["id"]
    opportunity_dict["createdAt"] = datetime.utcnow()
    opportunity_dict["updatedAt"] = datetime.utcnow()
    
    result = await db.opportunities.insert_one(opportunity_dict)
    
    return {
        "success": True,
        "opportunity": {
            "id": str(result.inserted_id),
            **opportunity_data.dict()
        }
    }

@api_router.put("/opportunities/{opportunity_id}")
async def update_opportunity(
    opportunity_id: str,
    opportunity_data: OpportunityCreate,
    current_user: dict = Depends(get_current_user)
):
    opportunity_dict = opportunity_data.dict()
    opportunity_dict["updatedAt"] = datetime.utcnow()
    
    result = await db.opportunities.update_one(
        {"_id": ObjectId(opportunity_id), "userId": current_user["id"]},
        {"$set": opportunity_dict}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Opportunity not found")
    
    return {"success": True, "opportunity": {**opportunity_data.dict(), "id": opportunity_id}}

@api_router.patch("/opportunities/{opportunity_id}/stage")
async def update_opportunity_stage(
    opportunity_id: str,
    stage_data: dict,
    current_user: dict = Depends(get_current_user)
):
    result = await db.opportunities.update_one(
        {"_id": ObjectId(opportunity_id), "userId": current_user["id"]},
        {"$set": {"stage": stage_data["stage"], "updatedAt": datetime.utcnow()}}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Opportunity not found")
    
    opportunity = await db.opportunities.find_one({"_id": ObjectId(opportunity_id)})
    
    return {
        "success": True,
        "opportunity": {
            "id": str(opportunity["_id"]),
            "title": opportunity["title"],
            "company": opportunity["company"],
            "amount": opportunity["amount"],
            "stage": opportunity["stage"],
            "probability": opportunity["probability"],
            "closeDate": opportunity["closeDate"],
            "owner": opportunity["owner"],
            "contact": opportunity.get("contact")
        }
    }

@api_router.delete("/opportunities/{opportunity_id}")
async def delete_opportunity(
    opportunity_id: str,
    current_user: dict = Depends(get_current_user)
):
    result = await db.opportunities.delete_one(
        {"_id": ObjectId(opportunity_id), "userId": current_user["id"]}
    )
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Opportunity not found")
    
    return {"success": True, "message": "Opportunity deleted"}

# ===================== Activities Routes =====================

@api_router.get("/activities")
async def get_activities(
    type: Optional[str] = None,
    current_user: dict = Depends(get_current_user)
):
    query = {"userId": current_user["id"]}
    
    if type:
        query["type"] = type
    
    activities = await db.activities.find(query).sort("date", -1).to_list(1000)
    
    return {
        "activities": [
            {
                "id": str(a["_id"]),
                "type": a["type"],
                "title": a["title"],
                "contact": a["contact"],
                "description": a.get("description"),
                "duration": a.get("duration"),
                "date": a["date"].isoformat() if isinstance(a["date"], datetime) else a["date"],
                "user": a["user"]
            }
            for a in activities
        ],
        "total": len(activities)
    }

@api_router.post("/activities")
async def create_activity(
    activity_data: ActivityCreate,
    current_user: dict = Depends(get_current_user)
):
    activity_dict = activity_data.dict()
    activity_dict["userId"] = current_user["id"]
    activity_dict["user"] = current_user["name"]
    activity_dict["date"] = datetime.utcnow()
    activity_dict["createdAt"] = datetime.utcnow()
    
    result = await db.activities.insert_one(activity_dict)
    
    return {
        "success": True,
        "activity": {
            "id": str(result.inserted_id),
            **activity_data.dict(),
            "user": current_user["name"],
            "date": activity_dict["date"].isoformat()
        }
    }

# ===================== Tasks Routes =====================

@api_router.get("/tasks")
async def get_tasks(
    status: Optional[str] = None,
    current_user: dict = Depends(get_current_user)
):
    query = {"userId": current_user["id"]}
    
    if status:
        query["status"] = status
    
    tasks = await db.tasks.find(query).to_list(1000)
    
    stats = {
        "total": len(tasks),
        "completed": len([t for t in tasks if t["status"] == "Completed"]),
        "inProgress": len([t for t in tasks if t["status"] == "In Progress"]),
        "todo": len([t for t in tasks if t["status"] == "Todo"])
    }
    
    return {
        "tasks": [
            {
                "id": str(t["_id"]),
                "title": t["title"],
                "description": t.get("description"),
                "dueDate": t["dueDate"],
                "priority": t["priority"],
                "status": t["status"],
                "assignedTo": t["assignedTo"],
                "contact": t.get("contact")
            }
            for t in tasks
        ],
        "total": len(tasks),
        "stats": stats
    }

@api_router.post("/tasks")
async def create_task(
    task_data: TaskCreate,
    current_user: dict = Depends(get_current_user)
):
    task_dict = task_data.dict()
    task_dict["userId"] = current_user["id"]
    task_dict["status"] = "Todo"
    task_dict["createdAt"] = datetime.utcnow()
    task_dict["updatedAt"] = datetime.utcnow()
    
    result = await db.tasks.insert_one(task_dict)
    
    return {
        "success": True,
        "task": {
            "id": str(result.inserted_id),
            **task_data.dict(),
            "status": "Todo"
        }
    }

@api_router.patch("/tasks/{task_id}/complete")
async def toggle_task_complete(
    task_id: str,
    status_data: dict,
    current_user: dict = Depends(get_current_user)
):
    result = await db.tasks.update_one(
        {"_id": ObjectId(task_id), "userId": current_user["id"]},
        {"$set": {"status": status_data["status"], "updatedAt": datetime.utcnow()}}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Task not found")
    
    task = await db.tasks.find_one({"_id": ObjectId(task_id)})
    
    return {
        "success": True,
        "task": {
            "id": str(task["_id"]),
            "title": task["title"],
            "description": task.get("description"),
            "dueDate": task["dueDate"],
            "priority": task["priority"],
            "status": task["status"],
            "assignedTo": task["assignedTo"],
            "contact": task.get("contact")
        }
    }

@api_router.delete("/tasks/{task_id}")
async def delete_task(
    task_id: str,
    current_user: dict = Depends(get_current_user)
):
    result = await db.tasks.delete_one(
        {"_id": ObjectId(task_id), "userId": current_user["id"]}
    )
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Task not found")
    
    return {"success": True, "message": "Task deleted"}

# ===================== Dashboard Routes =====================

@api_router.get("/dashboard/stats")
async def get_dashboard_stats(current_user: dict = Depends(get_current_user)):
    contacts_count = await db.contacts.count_documents({"userId": current_user["id"]})
    companies_count = await db.companies.count_documents({"userId": current_user["id"]})
    deals_count = await db.opportunities.count_documents({"userId": current_user["id"]})
    
    opportunities = await db.opportunities.find({"userId": current_user["id"]}).to_list(1000)
    revenue = sum([o["amount"] for o in opportunities if o["stage"] in ["Closed Won", "Negotiation"]])
    pipeline_value = sum([o["amount"] for o in opportunities])
    
    tasks_completed = await db.tasks.count_documents({"userId": current_user["id"], "status": "Completed"})
    
    return {
        "totalContacts": contacts_count,
        "totalCompanies": companies_count,
        "activeDeals": deals_count,
        "revenue": revenue,
        "pipelineValue": pipeline_value,
        "tasksCompleted": tasks_completed,
        "emailsSent": 234,
        "socialEngagement": 15420
    }

@api_router.get("/dashboard/charts")
async def get_dashboard_charts(current_user: dict = Depends(get_current_user)):
    # Mock chart data for now - can be enhanced with real aggregations
    return {
        "salesTrend": [
            {"month": "Jan", "revenue": 45000},
            {"month": "Feb", "revenue": 52000},
            {"month": "Mar", "revenue": 48000},
            {"month": "Apr", "revenue": 61000},
            {"month": "May", "revenue": 55000},
            {"month": "Jun", "revenue": 67000},
            {"month": "Jul", "revenue": 73000}
        ],
        "pipelineByStage": [
            {"stage": "Lead", "value": 150000},
            {"stage": "Qualified", "value": 280000},
            {"stage": "Discovery", "value": 420000},
            {"stage": "Proposal", "value": 650000},
            {"stage": "Negotiation", "value": 840000}
        ],
        "dealsByOwner": [
            {"name": current_user["name"], "deals": 12},
            {"name": "Sarah Smith", "deals": 9},
            {"name": "Mike Johnson", "deals": 7}
        ]
    }

# ===================== Reports Routes =====================

@api_router.get("/reports")
async def get_reports(current_user: dict = Depends(get_current_user)):
    reports = await db.reports.find({"userId": current_user["id"]}).to_list(1000)
    
    return {
        "reports": [
            {
                "id": str(r["_id"]),
                "name": r["name"],
                "type": r["type"],
                "frequency": r["frequency"],
                "lastRun": r["lastRun"]
            }
            for r in reports
        ]
    }

@api_router.post("/reports")
async def create_report(
    report_data: ReportCreate,
    current_user: dict = Depends(get_current_user)
):
    report_dict = report_data.dict()
    report_dict["userId"] = current_user["id"]
    report_dict["lastRun"] = datetime.utcnow().strftime("%Y-%m-%d")
    report_dict["createdAt"] = datetime.utcnow()
    
    result = await db.reports.insert_one(report_dict)
    
    return {
        "success": True,
        "report": {
            "id": str(result.inserted_id),
            **report_data.dict(),
            "lastRun": report_dict["lastRun"]
        }
    }

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
