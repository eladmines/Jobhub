"""
JobHub Backend Application

A FastAPI-based backend for the JobHub job platform.
Features include user management, job posting, applications, and more.

Author: JobHub Team
Version: 1.0.0
"""

__version__ = "1.0.0"
__author__ = "JobHub Team"
__description__ = "JobHub Backend API"

from .main import app

__all__ = ["app"]

