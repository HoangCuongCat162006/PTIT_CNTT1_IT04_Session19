import { useState, useRef, useEffect } from "react";

const RenderCounter = () => {
  const [value, setValue] = useState("");
  const renderCount = useRef(0);

  useEffect(() => {
    renderCount.current += 1;
  });

  return (
    <div>
        <h3>Bài 3</h3>
    <div style={{ padding: "20px", border: "1px solid #ccc", width: "300px" }}>
      <h2>Component Render Counter</h2>
      <div>
        <label>Input: </label>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </div>
      <p>Component da render: {renderCount.current} lan</p>
    </div>
  </div>
  );
};

export default RenderCounter;
