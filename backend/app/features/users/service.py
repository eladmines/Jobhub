from sqlalchemy.ext.asyncio import AsyncSession
from typing import Optional

from .repository import create_user, get_user_by_email, get_user_by_id, update_user


class UserService:
    async def email_exists(self, db: AsyncSession, email: str) -> bool:
        """Check if email already exists."""
        user = await get_user_by_email(db, email)
        return user is not None
    
    async def create_user(
        self, 
        db: AsyncSession, 
        email: str, 
        password_hash: str, 
        full_name: str | None = None,
        job_title: str | None = None
    ):
        """Create a new user."""
        return await create_user(db, email=email, hashed_password=password_hash, full_name=full_name, job_title=job_title)
    
    async def get_user_by_id(self, db: AsyncSession, user_id: int):
        """Get user by ID."""
        return await get_user_by_id(db, user_id)
    
    async def get_user_by_email(self, db: AsyncSession, email: str):
        """Get user by email."""
        return await get_user_by_email(db, email)
    
    async def update_user(self, db: AsyncSession, user_id: int, payload):
        """Update user profile."""
        return await update_user(db, user_id, payload)


