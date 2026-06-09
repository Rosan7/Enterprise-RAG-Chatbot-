def create_citations(chunks):

    citations = []

    for chunk in chunks:

        citations.append(
            {
                "chunk_id":
                chunk["id"],

                "source":
                chunk["source"],

                "preview":
                chunk["text"][:200]
            }
        )

    return citations