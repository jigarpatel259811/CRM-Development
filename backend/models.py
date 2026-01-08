from pydantic import BaseModel, Field, EmailStr
from typing import Optional, List
from datetime import datetime
from bson import ObjectId

class PyObjectId(ObjectId):
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid ObjectId")
        return ObjectId(v)

    @classmethod
    def __modify_schema__(cls, field_schema):
        field_schema.update(type="string")

# User Models
class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    role: str = "Sales Rep"

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class User(BaseModel):
    id: str = Field(alias="_id")
    name: str
    email: EmailStr
    role: str
    avatar: Optional[str] = None
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        json_encoders = {ObjectId: str}

# Contact Models
class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    company: Optional[str] = None
    jobTitle: Optional[str] = None
    address: Optional[str] = None

class Contact(BaseModel):
    id: str = Field(alias="_id")
    name: str
    email: EmailStr
    phone: Optional[str] = None
    company: Optional[str] = None
    jobTitle: Optional[str] = None
    address: Optional[str] = None
    status: str = "Active"
    userId: str
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    lastContact: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        json_encoders = {ObjectId: str}

# Company Models
class CompanyCreate(BaseModel):
    name: str
    industry: Optional[str] = None
    website: Optional[str] = None
    phone: Optional[str] = None
    address: Optional[str] = None
    employees: Optional[int] = None
    revenue: Optional[str] = None

class Company(BaseModel):
    id: str = Field(alias="_id")
    name: str
    industry: Optional[str] = None
    website: Optional[str] = None
    phone: Optional[str] = None
    address: Optional[str] = None
    employees: Optional[int] = None
    revenue: Optional[str] = None
    userId: str
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        json_encoders = {ObjectId: str}

# Opportunity Models
class OpportunityCreate(BaseModel):
    title: str
    company: str
    amount: float
    stage: str = "Qualified"
    probability: int = 50
    closeDate: str
    owner: str
    contact: Optional[str] = None

class Opportunity(BaseModel):
    id: str = Field(alias="_id")
    title: str
    company: str
    amount: float
    stage: str
    probability: int
    closeDate: str
    owner: str
    contact: Optional[str] = None
    userId: str
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        json_encoders = {ObjectId: str}

# Activity Models
class ActivityCreate(BaseModel):
    type: str
    title: str
    contact: str
    description: Optional[str] = None
    duration: Optional[str] = None

class Activity(BaseModel):
    id: str = Field(alias="_id")
    type: str
    title: str
    contact: str
    description: Optional[str] = None
    duration: Optional[str] = None
    date: datetime = Field(default_factory=datetime.utcnow)
    userId: str
    user: str
    createdAt: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        json_encoders = {ObjectId: str}

# Task Models
class TaskCreate(BaseModel):
    title: str
    description: Optional[str] = None
    dueDate: str
    priority: str = "Medium"
    assignedTo: str
    contact: Optional[str] = None

class Task(BaseModel):
    id: str = Field(alias="_id")
    title: str
    description: Optional[str] = None
    dueDate: str
    priority: str
    status: str = "Todo"
    assignedTo: str
    contact: Optional[str] = None
    userId: str
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        json_encoders = {ObjectId: str}

# Report Models
class ReportCreate(BaseModel):
    name: str
    type: str
    frequency: str

class Report(BaseModel):
    id: str = Field(alias="_id")
    name: str
    type: str
    frequency: str
    lastRun: str
    userId: str
    createdAt: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        json_encoders = {ObjectId: str}
