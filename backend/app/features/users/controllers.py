from typing import Optional
from fastapi import HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from passlib.context import CryptContext

from .schemas import UserCreate, UserUpdate, User
from .service import UserService

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


class UserController:
    def __init__(self):
        self.user_service = UserService()
    
    def hash_password(self, password: str) -> str:
        """Hash a plain text password."""
        return pwd_context.hash(password)
    
    def verify_password(self, plain_password: str, hashed_password: str) -> bool:
        """Verify a plain text password against its hash."""
        return pwd_context.verify(plain_password, hashed_password)
    
    async def register_user(self, payload: UserCreate, db: AsyncSession) -> User:
        """Register a new user with validation."""
        # Check if email already exists
        if await self.user_service.email_exists(db, payload.email):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST, 
                detail="Email already registered"
            )
        
        # Hash password before creating
        hashed_password = self.hash_password(payload.password)
        
        # Create user
        user = await self.user_service.create_user(
            db, 
            email=payload.email, 
            password_hash=hashed_password, 
            full_name=payload.full_name,
            job_title=payload.job_title
        )
        
        return user
    
    async def get_user_profile(self, user_id: int, db: AsyncSession) -> User:
        """Get user profile by ID with validation."""
        user = await self.user_service.get_user_by_id(db, user_id)
        if not user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, 
                detail="User not found"
            )
        return user
    
    async def update_user_profile(self, user_id: int, payload: UserUpdate, db: AsyncSession) -> User:
        """Update user profile with validation."""
        # Check if user exists
        existing_user = await self.user_service.get_user_by_id(db, user_id)
        if not existing_user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, 
                detail="User not found"
            )
        
        # If email is being updated, check for conflicts
        if payload.email and payload.email != existing_user.email:
            email_user = await self.user_service.get_user_by_email(db, payload.email)
            if email_user and email_user.id != user_id:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST, 
                    detail="Email already taken by another user"
                )
        
        # Update user
        updated_user = await self.user_service.update_user(db, user_id, payload)
        return updated_user
    
    async def authenticate_user(self, email: str, password: str, db: AsyncSession) -> Optional[User]:
        """Authenticate user with email and password."""
        user = await self.user_service.get_user_by_email(db, email)
        if not user:
            return None
        
        if not self.verify_password(password, user.hashed_password):
            return None
        
        return user
