import  { useRef } from "react";

const ScrollToSection = () => {
  const sectionRef = useRef(null);

  const scrollToContent = () => {
    sectionRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
        <h3>bài 7</h3>
    <div>
      <div
        style={{
          height: "50vh",
          background: "#3498db",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "#fff"
        }}
      >
        <h1>Cuộn tới nội dung</h1>
        <button
          onClick={scrollToContent}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            fontSize: "16px",
            cursor: "pointer"
          }}
        >
          Đi tới nội dung
        </button>
      </div>

      <div style={{ background:"grey", height: "80vh", padding: "20px",  }}>
        <p>Rikkei</p>

        <p>Academy</p>
      </div>

    <div
        ref={sectionRef}
        style={{
          height: "50vh",
          background: "#f1c40f",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "24px",
        }}
      >
        Đã tới nội dung
      </div>
    </div>
    </div>
  );
};

export default ScrollToSection;
