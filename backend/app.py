from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from fastapi import UploadFile
from fastapi import File
from pdf_utils import extract_text
from vector_store import documents
from chunker import chunk_text
from embedding_service import generate_embeddings
from faiss_store import build_index,hybrid_search
from prompt_builder import build_prompt
from llm_service import generate_answer
from faiss_store import build_bm25,documents
import faiss_store
from reranker import rerank
from citations import create_citations
from persistence import (
    save_index,
    load_index,
    save_documents,
    load_documents,
    save_all_documents,
    load_all_documents
)


app = FastAPI()

conversation_history = []
all_documents = (
    load_all_documents()
)

faiss_store.documents = (
    load_documents()
)

faiss_store.index = (
    load_index()
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    question: str

@app.post("/chat")
def chat(req: ChatRequest):

    history_context = build_chat_context()

    retrieval_query = f"""
    Conversation:

    {history_context}

    Current Question:

    {req.question}
    """
    candidates = hybrid_search(
    retrieval_query,
    k=10
    )

    chunks = rerank(
        req.question,
        candidates,
        top_k=3
    )

    history = build_chat_context()

    prompt = build_prompt(
        req.question,
        chunks,
        history
    )

    answer = generate_answer(
            prompt
        )

    conversation_history.append(
    {
        "role": "user",
        "content": req.question
    }
    )
    conversation_history.append(
    {
        "role": "assistant",
        "content": answer
    }
    )

    citations = create_citations(
        chunks
    )
    return {
        "answer": answer,
        "sources": citations
    }

@app.post("/upload")
async def upload_pdf(
    file: UploadFile = File(...)
):

    print("Rosan is Here")
    pdf_bytes = await file.read()

    text = extract_text(pdf_bytes)

    chunks = chunk_text(text)

    file_chunks = []

    for chunk in chunks:

        file_chunks.append(
            {
                "source": file.filename,
                "text": chunk
            }
        )
    
    global all_documents

    all_documents.extend(
        file_chunks
    )
    # print(len(chunks))
    # print(len(chunks))

    if len(all_documents) > 0:

        texts = [
            doc["text"]
            for doc in all_documents
        ]

        build_bm25(texts)


    embeddings = generate_embeddings(
        texts
    )

    faiss_store.documents.clear()

    for idx, doc in enumerate(all_documents):

        faiss_store.documents.append(
            {
                "id": idx,
                "source": doc["source"],
                "text": doc["text"]
            }
        )
    
    index = build_index(embeddings)

    faiss_store.index = index
    
    save_index(index)

    save_documents(
        faiss_store.documents
    )

    save_all_documents(
        all_documents
    )

    return {
    "text_length": len(text),
    "chunks": len(chunks)
    }

@app.post("/hybrid-test")
def hybrid_test(
    req: ChatRequest
):

    results = hybrid_search(
        req.question
    )

    return {
        "results": results
    }

@app.post("/rerank-test")
def rerank_test(
    req: ChatRequest
):

    candidates = hybrid_search(
        req.question,
        k=10
    )

    ranked = rerank(
        req.question,
        candidates,
        top_k=3
    )

    return {
        "ranked_chunks": ranked
    }


def get_recent_history(
    n=6
):
    return conversation_history[-n:]


def build_chat_context():

    history = get_recent_history()

    context = ""

    for msg in history:

        context += (
            f"{msg['role']}: "
            f"{msg['content']}\n"
        )

    return context


@app.post("/clear-memory")
def clear_memory():

    conversation_history.clear()

    return {
        "message":
        "Memory cleared"
    }

@app.get("/documents")
def get_documents():

    return {
        "documents":
        list(
            set(
                doc["source"]
                for doc in all_documents
            )
        )
    }