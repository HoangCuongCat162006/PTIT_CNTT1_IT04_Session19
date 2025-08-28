import { useState } from "react";

const RandomQuote = () => {
  const quotes = [
    "Học, học nữa, học mãi.",
    "Thất bại là mẹ thành công.",
    "Không gì là không thể.",
    "Kiến tha lâu đầy tổ.",
    "Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau.",
  ];

  const [quote, setQuote] = useState("Lấy câu nói mới");

  const handleClick = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  return (
    <div>
        <h3>Bài 5</h3>
    <div
      style={{
        maxWidth: "400px",
        margin: "30px auto",
        textAlign: "center",
        padding: "20px",
        border: "1px solid #ddd",
      }}
    >
      <h2><b>Câu nói truyển cảm hứng hôm nay</b></h2>
      <p style={{ fontStyle: "italic", marginBottom: "20px" }}>"{quote}"</p>
      <button
        onClick={handleClick}
        style={{
          padding: "10px 20px",
          background: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Lấy câu nói mới
      </button>
    </div>
    </div>
  );
};

export default RandomQuote;
