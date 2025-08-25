import { useState } from "react";
import { Component } from "react";

export default function ColorForm() {
  const [color, setColor] = useState(""); 
  const [inputColor, setInputColor] = useState("#000000"); 
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setColor(inputColor); 
  };
  return (
    <div style={{ padding: "20px" }}>
      <h2>
        Color: {color ? <span>{color}</span> : <span>Chưa chọn màu</span>}
      </h2>
      <form onSubmit={handleSubmit}>
        <label>
          Màu sắc:
          <input
            type="color"
            value={inputColor}
            onChange={(e) => setInputColor(e.target.value)}
            style={{ marginLeft: "10px" }}
          />
        </label>
        <br />
        <button type="submit" style={{ marginTop: "10px" }}>
          Submit
        </button>
      </form>
    </div>
  );
}
