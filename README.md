# 🚀 Enterprise RAG Chatbot

An enterprise-grade Retrieval-Augmented Generation (RAG) system built using FastAPI, React, Express.js, FAISS, BM25, Cross-Encoder Re-ranking, and Google Gemini.

The application allows users to upload multiple PDF documents, perform intelligent semantic search, retrieve relevant context using hybrid retrieval, and generate grounded responses with source citations.

---

## ✨ Features

### 📚 Multi-Document Knowledge Base

* Upload and index multiple PDF documents
* Persistent document storage
* Automatic text extraction and chunking

### 🔍 Hybrid Retrieval

* Dense vector search using FAISS
* Sparse keyword search using BM25
* Hybrid ranking for improved retrieval accuracy

### 🎯 Re-Ranking Layer

* Cross-Encoder based relevance scoring
* Improves retrieval precision
* Filters noisy search results

### 🤖 Generative AI

* Google Gemini 2.5 Flash integration
* Context-aware response generation
* Hallucination reduction through retrieval grounding

### 🧠 Conversation Memory

* Multi-turn contextual conversations
* Memory-aware prompt construction
* Better follow-up question handling

### 📌 Source Citations

* Traceable document references
* Citation generation for retrieved chunks
* Improved trust and explainability

### 💾 Persistence Layer

* FAISS index persistence
* Document metadata storage
* No re-indexing required after restart

### 🐳 Dockerized Deployment

* Frontend container
* Express Gateway container
* FastAPI container
* One-command deployment using Docker Compose

---

# 🏗️ System Architecture

```text
React Frontend
        │
        ▼
Express Gateway
        │
        ▼
FastAPI Backend
        │
        ▼
Conversation Memory
        │
        ▼
Document Store
        │
        ▼
Hybrid Retrieval
 ├── FAISS Vector Search
 ├── BM25 Keyword Search
 └── Cross Encoder Reranker
        │
        ▼
Google Gemini
        │
        ▼
Grounded Response + Citations
```

---

# 🛠️ Tech Stack

## Frontend

* React.js
* Vite
* JavaScript
* CSS

## Backend

* FastAPI
* Python
* Express.js
* REST APIs

## AI / GenAI

* Google Gemini 2.5 Flash
* Sentence Transformers
* RAG Pipeline
* Prompt Engineering

## Retrieval

* FAISS
* BM25
* Hybrid Search
* Cross Encoder Re-ranking

## Data Processing

* PyPDF
* Chunking
* Embeddings

## Deployment

* Docker
* Docker Compose

---

# 📂 Project Structure

```text
Enterprise-RAG-Chatbot/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── Dockerfile
│
├── gateway/
│   ├── server.js
│   └── Dockerfile
│
├── backend/
│   ├── app.py
│   ├── faiss_store.py
│   ├── embedding_service.py
│   ├── llm_service.py
│   ├── reranker.py
│   ├── persistence.py
│   ├── storage/
│   └── Dockerfile
│
└── docker-compose.yml
```

---

# ⚙️ Retrieval Pipeline

### Step 1

PDF Upload & Text Extraction

### Step 2

Chunk Generation

### Step 3

Embedding Creation using Sentence Transformers

### Step 4

Vector Storage in FAISS

### Step 5

BM25 Keyword Index Creation

### Step 6

Hybrid Search

### Step 7

Cross Encoder Re-ranking

### Step 8

Prompt Construction

### Step 9

Gemini Response Generation

### Step 10

Citation Generation

---

# 🚀 Running Locally

## Clone Repository

```bash
git clone https://github.com/Rosan7/Enterprise-RAG-Chatbot-.git
cd Enterprise-RAG-Chatbot-
```

## Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn app:app --reload
```

## Gateway

```bash
cd gateway
npm install
node server.js
```

## Frontend

```bash
cd frontend
npm install
npm run dev
```

---

# 🐳 Docker Deployment

```bash
docker-compose up --build
```

Application URLs:

```text
Frontend : http://localhost:5173
Gateway  : http://localhost:5000
Backend  : http://localhost:8000
```

---

# 📈 Future Enhancements

* Role-Based Access Control (RBAC)
* Multi-user Chat Sessions
* Azure OpenAI Integration
* PostgreSQL Metadata Store
* LangGraph Agent Workflow
* Evaluation Framework (RAGAS)
* Streaming Responses
* Document Versioning
* Kubernetes Deployment

---

# 💡 Key Learning Outcomes

* Retrieval-Augmented Generation (RAG)
* Hybrid Search Architectures
* Vector Databases and Embeddings
* Large Language Model Integration
* Production API Design
* Dockerized AI Deployments
* Enterprise-Scale GenAI Systems

---

# 👨‍💻 Author

**Rosan Sen**

AI / GenAI Engineer

* Python
* FastAPI
* LLM Applications
* RAG Systems
* Machine Learning
* Generative AI
