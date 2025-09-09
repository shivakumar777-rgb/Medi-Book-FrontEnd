import React, { useState } from "react";
import { uploadReport } from "../services/api";

const UploadReport = () => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a file first");
      return;
    }
    const res = await uploadReport(file);
    setMessage(res.success ? `✅ ${res.message}` : `❌ ${res.message}`);
  };

  return (
    <div>
      <h2>Upload New Report</h2>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload</button>
      {message && <p>{message}</p>}
    </div>
  );
};

export default UploadReport;
