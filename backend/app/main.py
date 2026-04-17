# from fastapi import FastAPI
# from app.db.database import engine
# from app.db.base import Base
# from app.api.routes import user


# app = FastAPI()

# #create tables
# Base.metadata.create_all(bind=engine)

# #Include routes
# app.include_router(user.router)



from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.db.database import engine
from app.db.base import Base
from app.api.routes import user

app = FastAPI()

# ✅ Add CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow all origins (for development)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# create tables
Base.metadata.create_all(bind=engine)

# Include routes
app.include_router(user.router)