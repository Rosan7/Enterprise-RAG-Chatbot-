function Sidebar({ clearChat }) {
  return (
    <div className="sidebar">

      <h2>Enterprise RAG</h2>

      <button
        className="new-chat-btn"
        onClick={clearChat}
      >
        + New Chat
      </button>

      <div className="sidebar-section">
        <h3>📄 Documents</h3>

        <p>Transformers.pdf</p>
        <p>Attention.pdf</p>
      </div>

      <div className="sidebar-section">
        <h3>💬 History</h3>

        <p>Chat Session 1</p>
        <p>Chat Session 2</p>
      </div>

    </div>
  );
}

export default Sidebar;