from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from ...common.deps import get_db
from .schemas import User, UserCreate, UserUpdate
from .controllers import UserController

router = APIRouter()


@router.post("/", response_model=User, status_code=201)
async def register(payload: UserCreate, db: AsyncSession = Depends(get_db)):
    """Register a new user."""
    controller = UserController()
    return await controller.register_user(payload, db)


@router.get("/{user_id}", response_model=User)
async def get_profile(user_id: int, db: AsyncSession = Depends(get_db)):
    """Get user profile by ID."""
    controller = UserController()
    return await controller.get_user_profile(user_id, db)


@router.put("/{user_id}", response_model=User)
async def update_profile(user_id: int, payload: UserUpdate, db: AsyncSession = Depends(get_db)):
    """Update user profile."""
    controller = UserController()
    return await controller.update_user_profile(user_id, payload, db)


