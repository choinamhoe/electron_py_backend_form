import React, { useState } from "react";
const { ipcRenderer } = window.require("electron");

const FileUploader: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const fileData = reader.result; // Base64 인코딩된 파일 데이터
      setLoading(true); // 로딩 화면 표시
      setResult(""); // 이전 결과 초기화

      ipcRenderer.send("upload-file", { name: file.name, data: fileData });
    };
  };

  ipcRenderer.on("upload-result", (event, response) => {
    setLoading(false); // 로딩 화면 숨김
    setResult(response.message);
  });

  return (
    <div>
      <input type="file" onChange={handleFileChange} />
      {loading && <p>로딩 중...</p>}
      {result && <p>결과: {result}</p>}
    </div>
  );
};

export default FileUploader;
