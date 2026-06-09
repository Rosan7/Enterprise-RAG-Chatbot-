import { useState } from "react";

function FileUpload({ onUpload }) {

  const [file, setFile] = useState(null);

  const handleUpload = () => {
    if (file) {
      onUpload(file);
    }
  };

  return (
    <>
      <input
        type="file"
        accept=".pdf"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button onClick={handleUpload}>
        Upload
      </button>
    </>
  );
}

export default FileUpload;