function MessageBubble({
  sender,
  text,
  sources
}) {
  return (
    <div
      className={`message ${sender}`}
    >
      <p>{text}</p>

      {sources &&
        sources.length > 0 && (
          <div className="sources">
            <h4>Sources</h4>

            {sources.map((source, index) => (

        <div
          key={index}
          className="source-card"
        >

          <strong>
            {source.source}
          </strong>

          <p>
            {source.preview}
          </p>

        </div>

      ))}
          </div>
        )}
    </div>
  );
}

export default MessageBubble;