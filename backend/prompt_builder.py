def build_prompt(
    question,
    chunks,
    history
):

    context = "\n".join(
        chunk["text"]
        for chunk in chunks
    )

    prompt = f"""
You are a helpful assistant.

Conversation History:

{history}

Retrieved Context:

{context}

Current Question:

{question}

Answer only using the
retrieved context.
"""

    return prompt