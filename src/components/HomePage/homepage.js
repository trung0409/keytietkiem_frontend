import React, { useEffect, useState } from "react";
import axios from "axios";

const HomePage = () => {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // 🔹 Gọi API backend
      const res = await axios.get(process.env.REACT_APP_HOMEPAGE_API);
      setMessage(res.data.message); // 🔹 Lưu message từ API vào state
      console.log("✅ API Response:", res.data);
    } catch (error) {
      console.error("❌ Lỗi khi gọi API:", error);
      setMessage("Không thể kết nối đến API 😢");
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>Trang chủ KeyTietKiem</h1>
      <h2>{message || "Đang tải..."}</h2>
    </div>
  );
};

export default HomePage;
