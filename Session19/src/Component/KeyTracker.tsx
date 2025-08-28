import { useState, useEffect } from "react";

const KeyTracker = () => {
  const [key, setKey] = useState("Nhấn phím bất kỳ");

  useEffect(() => {
    const handleKeyDown = (event: { key: React.SetStateAction<string>; }) => {
      setKey(event.key);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div>
        <h3>Bài 6</h3>
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "40vh",
        fontSize: "48px",
        fontWeight: "bold",
        background:"black",
        color:"white"
      }}
    >
        Phím bạn vừa nhấn : <br /> {key}

      
    </div>
    </div>
  );
};

export default KeyTracker;
