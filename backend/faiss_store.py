import faiss
import numpy as np
from rank_bm25 import BM25Okapi
from retriever import retrieve

index = None
documents = []
bm25 = None


def build_index(embeddings):

    dimension = embeddings.shape[1]

    index = faiss.IndexFlatIP(
            dimension
        )

    index.add(
        embeddings.astype(
            "float32"
        )
    )

    return index

def build_bm25(chunks):

    global bm25

    tokenized_chunks = [
        chunk.split()
        for chunk in chunks
    ]

    bm25 = BM25Okapi(
        tokenized_chunks
    )

    return chunks

def bm25_search(
    query,
    k=5
):

    global bm25
    global documents

    tokenized_query = query.split()

    scores = bm25.get_scores(
        tokenized_query
    )

    ranked_indices = sorted(
        range(len(scores)),
        key=lambda i: scores[i],
        reverse=True
    )

    results = []

    for idx in ranked_indices[:k]:

        results.append(
            documents[idx]
        )

    return results

def hybrid_search(
    query,
    k=5
):
    faiss_results = retrieve(
        query,
        k
    )

    bm25_results = bm25_search(
        query,
        k
    )

    merged = []

    seen = set()

    for chunk in (
        faiss_results +
        bm25_results
    ):

        if chunk["id"] not in seen:

            merged.append(
                chunk
            )

            seen.add(
                chunk["id"]
            )
    return merged[:k]