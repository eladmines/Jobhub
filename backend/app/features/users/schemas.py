from typing import Optional

from pydantic import BaseModel, EmailStr


class UserBase(BaseModel):
	email: EmailStr
	full_name: Optional[str] = None
	job_title: Optional[str] = None


class UserCreate(UserBase):
	password: str


class UserUpdate(BaseModel):
	email: Optional[EmailStr] = None
	full_name: Optional[str] = None
	job_title: Optional[str] = None


class User(UserBase):
	id: int

	class Config:
		from_attributes = True


