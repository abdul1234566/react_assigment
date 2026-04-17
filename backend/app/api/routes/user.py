# from fastapi import APIRouter, Depends, HTTPException
# from sqlalchemy.orm import Session
# from app.schemas.user import UserCreate, UserUpdate, UserResponse
# from app.crud import user as crud
# from app.dependencies.db import get_db
# from app.schemas.user import UserCreate, UserLogin

# router = APIRouter(prefix="/users", tags=["Users"])


# @router.post("/", response_model=UserResponse)
# def create(user: UserCreate, db: Session = Depends(get_db)):
#     return crud.create_user(db, user)


# @router.get("/", response_model=list[UserResponse])
# def read_all(db: Session = Depends(get_db)):
#     return crud.get_users(db)


# @router.get("/{user_id}", response_model=UserResponse)
# def read_one(user_id: int, db: Session = Depends(get_db)):
#     db_user = crud.get_user(db, user_id)
#     if not db_user:
#         raise HTTPException(status_code=404, detail="User not found")
#     return db_user


# @router.put("/{user_id}", response_model=UserResponse)
# def update(user_id: int, user: UserUpdate, db: Session = Depends(get_db)):
#     db_user = crud.update_user(db, user_id, user)
#     if not db_user:
#         raise HTTPException(status_code=404, detail="User not found")
#     return db_user


# @router.delete("/{user_id}")
# def delete(user_id: int, db: Session = Depends(get_db)):
#     db_user = crud.delete_user(db, user_id)
#     if not db_user:
#         raise HTTPException(status_code=404, detail="User not found")
#     return {"message": "User deleted successfully"}

# @router.post("/signup")
# def signup(user: UserCreate, db: Session = Depends(get_db)):
#     existing = db.query(user).filter(user.email == user.email).first()

#     if existing:
#         raise HTTPException(status_code=400, detail="Email already exists")

#     new_user = user(name=user.name, email=user.email)
#     db.add(new_user)
#     db.commit()
#     db.refresh(new_user)

#     return {"message": "User created"}

# @router.post("/login")
# def login(user: UserLogin, db: Session = Depends(get_db)):
#     existing = db.query(user).filter(user.email == user.email).first()

#     if not existing:
#         raise HTTPException(status_code=400, detail="User not found")

#     return {
#         "message": "Login successful",
#         "user": existing
#     }




from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.schemas.user import UserCreate, UserUpdate, UserResponse, UserLogin
from app.crud import user as crud
from app.dependencies.db import get_db
from app.models.user import User   # ✅ IMPORTANT FIX

router = APIRouter(prefix="/users", tags=["Users"])


# ================= CREATE (CRUD) =================
@router.post("/", response_model=UserResponse)
def create(user: UserCreate, db: Session = Depends(get_db)):
    return crud.create_user(db, user)


# ================= SIGNUP =================
@router.post("/signup")
def signup(user: UserCreate, db: Session = Depends(get_db)):

    existing = db.query(User).filter(User.email == user.email).first()

    if existing:
        raise HTTPException(status_code=400, detail="Email already exists")

    new_user = User(name=user.name, email=user.email)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {"message": "User created"}


# ================= LOGIN =================
@router.post("/login")
def login(user: UserLogin, db: Session = Depends(get_db)):

    existing = db.query(User).filter(User.email == user.email).first()

    if not existing:
        raise HTTPException(status_code=400, detail="User not found")

    return {
        "message": "Login successful",
        "user": existing
    }


# ================= READ ALL =================
@router.get("/", response_model=list[UserResponse])
def read_all(db: Session = Depends(get_db)):
    return crud.get_users(db)


# ================= READ ONE (KEEP LAST BEFORE /{id}) =================
@router.get("/{user_id}", response_model=UserResponse)
def read_one(user_id: int, db: Session = Depends(get_db)):
    db_user = crud.get_user(db, user_id)

    if not db_user:
        raise HTTPException(status_code=404, detail="User not found")

    return db_user


# ================= UPDATE =================
@router.put("/{user_id}", response_model=UserResponse)
def update(user_id: int, user: UserUpdate, db: Session = Depends(get_db)):
    db_user = crud.update_user(db, user_id, user)

    if not db_user:
        raise HTTPException(status_code=404, detail="User not found")

    return db_user


# ================= DELETE =================
@router.delete("/{user_id}")
def delete(user_id: int, db: Session = Depends(get_db)):
    db_user = crud.delete_user(db, user_id)

    if not db_user:
        raise HTTPException(status_code=404, detail="User not found")

    return {"message": "User deleted successfully"}