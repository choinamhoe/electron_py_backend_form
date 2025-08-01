import { useState } from "react";
import axios from "axios";

export default function FetchHello() {
  const [message, setMessage] = useState("");

  const fetchMessage = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/hello");
      console.log(response);
      setMessage(response.data.message);
    } catch (error) {
      console.error("데이터를 가져오는 중 오류 발생:", error);
      setMessage("오류 발생: 데이터를 불러올 수 없습니다.");
    }
  };

  return (
    <div>
      <button onClick={fetchMessage}>메시지 가져오기</button>
      <p>{message}</p>
    </div>
  );
}
