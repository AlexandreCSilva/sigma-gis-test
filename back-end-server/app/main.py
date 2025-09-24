import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import upload, geojson

origins = [
  "*"
]

UPLOAD_DIRECTORY = os.getenv("UPLOAD_DIRECTORY")

if not os.path.exists(UPLOAD_DIRECTORY):
  os.makedirs(UPLOAD_DIRECTORY)

app = FastAPI()

app.add_middleware(
  CORSMiddleware,
  allow_origins=origins,
  allow_credentials=True,
  allow_methods=["*"],
  allow_headers=["*"],
)

app.include_router(upload.router)
app.include_router(geojson.router)