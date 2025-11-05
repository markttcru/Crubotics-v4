from fastapi import APIRouter, Depends, HTTPException, Header
from sqlalchemy.orm import Session
from typing import Optional
from ..database import get_db, Base, engine
from ..models.user import User
from ..schemas.auth import UserCreate, UserLogin, UserOut
from ..services.auth import hash_password, verify_password, create_access_token, decode_token

Base.metadata.create_all(bind=engine)

router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/register", response_model=UserOut)
def register(user: UserCreate, db: Session = Depends(get_db)):
    if db.query(User).filter(User.email == user.email).first():
        raise HTTPException(400, "Email already registered")
    u = User(email=user.email, password_hash=hash_password(user.password), role=user.role or "youth")
    db.add(u); db.commit(); db.refresh(u)
    return u

@router.post("/login")
def login(creds: UserLogin, db: Session = Depends(get_db)):
    u = db.query(User).filter(User.email == creds.email).first()
    if not u or not verify_password(creds.password, u.password_hash):
        raise HTTPException(401, "Invalid credentials")
    token = create_access_token({"sub": u.email, "role": u.role, "uid": u.id})
    return {"access_token": token, "token_type": "bearer"}

def require_auth(authorization: Optional[str] = Header(None), db: Session = Depends(get_db)) -> User:
    if not authorization or not authorization.lower().startswith("bearer "):
        raise HTTPException(401, "Missing bearer token")
    token = authorization.split(" ",1)[1]
    payload = decode_token(token)
    if not payload:
        raise HTTPException(401, "Invalid token")
    u = db.query(User).filter(User.email == payload.get("sub")).first()
    if not u:
        raise HTTPException(401, "User not found")
    return u
