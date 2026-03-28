from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="SportsBetting API")

# Allows your Angular app to talk to this server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "SportsBetting API is running"}

@app.get("/health")
def health():
    return {"status": "ok"}