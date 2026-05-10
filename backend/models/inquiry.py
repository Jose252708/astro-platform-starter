from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from datetime import datetime
import uuid

class InquiryCreate(BaseModel):
    productId: str
    productTitle: str
    name: str
    email: EmailStr
    phone: str
    requestType: str
    message: Optional[str] = ""

class Inquiry(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    productId: str
    productTitle: str
    name: str
    email: str
    phone: str
    requestType: str
    message: str
    status: str = "pending"
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }
