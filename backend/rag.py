import os
import chromadb
from chromadb.utils import embedding_functions
from sentence_transformers import SentenceTransformer
from dotenv import load_dotenv

load_dotenv()

## CONFIG

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
CHROMA_PATH = os.getenv("CHROMA_PATH")
EMBEDDING_MODEL = os.getenv("EMBEDDING_MODEL")
COLLECTION_PRODUCT = os.getenv("PRODUCTS_CSV")
COLLECTION_FAQ = os.getenv("FAQ_CSV")

## CHROMA CLIENT

def get_client():
    """Return the ChromaDB client"""
    return chromadb.PersistentClient(path=CHROMA_PATH)

def get_encoder():
    """Return the embedding function using SentenceTransformer"""
    return SentenceTransformer(EMBEDDING_MODEL)

def get_collection(name: str):
    """Return the collection with the given name"""
    client = get_client()
    try:
        return client.get_collection(name=name)
    except Exception as e:
        print(f"[{name}] collection not found in {CHROMA_PATH}. Run the embedding script first to create it. Error: {e}")

def encode_query(query:str):
    """Encode a query into an embedding vector"""
    return get_encoder().encode(query).tolist()

