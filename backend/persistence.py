import json
import faiss

def save_index(index):

    faiss.write_index(
        index,
        "storage/faiss.index"
    )

def load_index():

    try:

        return faiss.read_index(
            "storage/faiss.index"
        )

    except:

        return None
    
def save_documents(
    documents
):

    with open(
        "storage/documents.json",
        "w"
    ) as f:

        json.dump(
            documents,
            f
        )

def load_documents():

    try:

        with open(
            "storage/documents.json",
            "r"
        ) as f:

            return json.load(
                f
            )

    except:

        return []

def save_all_documents(
    all_documents
):

    with open(
        "storage/all_documents.json",
        "w"
    ) as f:

        json.dump(
            all_documents,
            f
        )

def load_all_documents():

    try:

        with open(
            "storage/all_documents.json",
            "r"
        ) as f:

            return json.load(
                f
            )

    except:

        return []