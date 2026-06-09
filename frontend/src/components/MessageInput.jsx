import { useState } from "react";

function MessageInput({
  sendMessage
}) {

  const [question,setQuestion] = useState("");

  const handleSend = () => {

    sendMessage(question);

    setQuestion("");
  };

  return (
    <div className="message-input">

      <input
        type="text"
        value={question}
        placeholder="Ask a question..."
        onChange={(e) =>
          setQuestion(e.target.value)
        }
        onKeyDown={(e) => {

          if (e.key === "Enter") {
            handleSend();
          }

        }}
      />

      <button onClick={handleSend}>
        Send
      </button>

    </div>
  );
}

export default MessageInput;