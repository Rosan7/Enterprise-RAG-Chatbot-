import MessageBubble from "./MessageBubble";

function ChatWindow({
  messages,
  loading
}) {

  return (
    <div className="chat-window">

      {
        messages.map((msg, index) => (
          <MessageBubble
            key={index}
            sender={msg.sender}
            text={msg.text}
            sources={msg.sources}
          />
        ))
      }

      {
        loading &&
        <div className="typing">
          Thinking...
        </div>
      }

    </div>
  );
}

export default ChatWindow;