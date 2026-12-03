from datetime import UTC, date, datetime
from enum import Enum

from sqlmodel import Field, SQLModel


class Priority(str, Enum):
    low = "low"
    medium = "medium"
    high = "high"


class TaskBase(SQLModel):
    title: str = Field(min_length=1, max_length=200)
    description: str = Field(default="", max_length=2000)
    priority: Priority = Priority.medium
    due_date: date | None = None


class Task(TaskBase, table=True):
    id: int | None = Field(default=None, primary_key=True)
    done: bool = False
    created_at: datetime = Field(default_factory=lambda: datetime.now(UTC))


class TaskCreate(TaskBase):
    pass


class TaskUpdate(SQLModel):
    """All fields optional: only the fields sent are changed (PATCH)."""

    title: str | None = Field(default=None, min_length=1, max_length=200)
    description: str | None = Field(default=None, max_length=2000)
    priority: Priority | None = None
    due_date: date | None = None
    done: bool | None = None


class TaskRead(TaskBase):
    id: int
    done: bool
    created_at: datetime
