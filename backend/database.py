from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv

load_dotenv()

class Database:
    client: AsyncIOMotorClient = None

db = Database()

async def get_database() -> AsyncIOMotorClient:
    return db.client

async def connect_to_mongo():
    """Create database connection"""
    mongo_url = os.environ.get('MONGO_URL')
    db.client = AsyncIOMotorClient(mongo_url)
    
async def close_mongo_connection():
    """Close database connection"""
    db.client.close()

def get_collection(collection_name: str):
    """Get collection from database"""
    database = db.client[os.environ.get('DB_NAME')]
    return database[collection_name]