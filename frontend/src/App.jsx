import { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import MessageInput from "./components/MessageInput";
import FileUpload from "./components/FileUpload";
import SourceCard from "./components/SourceCard";

function App() {

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Upload a PDF and ask questions."
    }
  ]);

  const [uploadedFile, setUploadedFile] = useState(null);

  const [loading, setLoading] = useState(false);

  const [sources, setSources] = useState([
    // {
    //   page: 12,
    //   title: "Attention Is All You Need",
    //   content: "Self-attention allows models..."
    // }
  ]);

  const sendMessage = async (question) => {

    if (!question.trim()) return;

    // const userMessage = {
    //    role: "user",
    //    text: question
    // };

    setMessages(prev => [
        ...prev,
        {
            sender: "user",
            text: question
        }
    ]);

    setLoading(true);

    try {

        const response =
            await fetch(
                "http://localhost:5000/chat",
                {
                    method: "POST",
                    headers: {
                        "Content-Type":
                            "application/json"
                    },
                    body: JSON.stringify({
                        question
                    })
                }
            );

        const data =
            await response.json();
        

        const botMessage = {
          role: "assistant",
          text: data.answer,
          sources: data.sources
        };
        setMessages(prev => [
            ...prev,
            botMessage
        ]);

        setInput("");

    } catch (err) {

        setMessages(prev => [
            ...prev,
            {
                sender: "bot",
                text:
                    "Error contacting server"
            }
        ]);

    } finally {

        setLoading(false);

    }

  };

  const clearChat = () => {
  setMessages([
    {
      sender: "bot",
      text: "New chat started. Ask a question about the uploaded document."
    }
  ]);

  setSources([]);
  };

  const uploadFile = async(file) => {
  

  console.log("Uploading:" + file);

  const formData =
      new FormData();
  
  
  formData.append("file", file, file.name);


  try {

      const response =
          await fetch(
              "http://localhost:5000/upload",
              {
                  method: "POST",
                  body: formData
              }
          );

      const data =
          await response.json();

      console.log(data);

  } catch(err) {

      console.error(err);

  }
  };

  return (
    <div className="app">

      <Sidebar clearChat={clearChat} />

      <div className="main-content">

        <div className="header">
          <h1>Enterprise RAG Assistant</h1>
          <p>Ask questions about uploaded documents</p>
        </div>

        <FileUpload onUpload={uploadFile} />

        <ChatWindow
          messages={messages}
          loading={loading}
        />

        <MessageInput
          sendMessage={sendMessage}
        />
        
        

        <div className="sources-section">
          <h3>Sources Used</h3>

          {
            sources.map((source,index) => (
              <SourceCard
                key={index}
                source={source}
              />
            ))
          }

        </div>

      </div>

    </div>
  );
}

export default App;