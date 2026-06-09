import faiss_store
from embedding_service import model
import numpy as np

def retrieve(query, k=5):

    query_embedding = model.encode(
        [query],
        normalize_embeddings=True
    )

    scores, indices = (
        faiss_store.index.search(
            query_embedding.astype("float32"),
            k
        )
    )

    results = []

    for idx in indices[0]:

        if idx >= 0:
            results.append(
                faiss_store.documents[idx]
            )

    return results