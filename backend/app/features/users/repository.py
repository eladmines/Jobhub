from typing import Optional
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from .models import User


async def get_user_by_email(db: AsyncSession, email: str) -> Optional[User]:
	"""Get user by email."""
	result = await db.execute(select(User).filter(User.email == email))
	return result.scalar_one_or_none()


async def get_user_by_id(db: AsyncSession, user_id: int) -> Optional[User]:
	"""Get user by ID."""
	result = await db.execute(select(User).filter(User.id == user_id))
	return result.scalar_one_or_none()


async def create_user(
	db: AsyncSession, 
	email: str, 
	hashed_password: str, 
	full_name: str | None = None,
	job_title: str | None = None
) -> User:
	"""Create a new user."""
	user = User(
		email=email, 
		hashed_password=hashed_password, 
		full_name=full_name,
		job_title=job_title
	)
	db.add(user)
	await db.commit()
	await db.refresh(user)
	return user


async def update_user(db: AsyncSession, user_id: int, payload) -> Optional[User]:
	"""Update user profile."""
	user = await get_user_by_id(db, user_id)
	if not user:
		return None
	
	# Update only provided fields
	update_data = payload.model_dump(exclude_unset=True)
	for field, value in update_data.items():
		setattr(user, field, value)
	
	await db.commit()
	await db.refresh(user)
	return user


