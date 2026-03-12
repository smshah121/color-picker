import React, { useState } from 'react'

const ColorPicker = () => {
const [selectedColor, setSelectedColor] = useState({ hex: null, name: null });
const [focusedIndex, setFocusedIndex] = useState(null);
const [hoveredColor, setHoveredColor] = useState(null);
const colors = [
  { name: "Red", hex: "#FF0000" },
  { name: "Green", hex: "#00FF00" },
  { name: "Blue", hex: "#0000FF" },
  { name: "Yellow", hex: "#FFFF00" },
  { name: "Cyan", hex: "#00FFFF" },
  { name: "Magenta", hex: "#FF00FF" },
];
  // click → select color
  const handleClick = (color) => {
    setSelectedColor(color);
  }

  // mouse enter → preview color on body
  const handleMouseEnter = (hex) => {
    setHoveredColor(hex);
    document.body.style.backgroundColor = hex;
  }

  // mouse leave → remove preview
  const handleMouseLeave = () => {
    setHoveredColor(null);
    document.body.style.backgroundColor = "";
  }

  // tab focus → highlight box
  const handleFocus = (index) => {
    setFocusedIndex(index);
  }

  // tab away → remove highlight
  const handleBlur = () => {
    setFocusedIndex(null);
  }

  // arrow keys → navigate between colors
  const handleKeyDown = (e, index) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      // move to next color
      const nextIndex = (index + 1) % colors.length;
      setFocusedIndex(nextIndex);
      setSelectedColor(colors[nextIndex]);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      // move to previous color
      const prevIndex = (index - 1 + colors.length) % colors.length;
      setFocusedIndex(prevIndex);
      setSelectedColor(colors[prevIndex]);
    } else if (e.key === "Enter" || e.key === " ") {
      // select current color with Enter or Space
      setSelectedColor(colors[index]);
    }
  }

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
    }}>
      
        <div className="color-picker">
  <h1>Color Picker</h1>
  <div style={{
    display: "flex",
            alignItems: "center",
            justifyContent: "center"
  }} className="color-list">
    {colors.map((color, index) => (
      <div
        key={index}
        className={`color-item ${focusedIndex === index ? 'focused' : ''}`}
        style={
          { 
          backgroundColor: color.hex,
          width: "100px",
            height: "100px",
            cursor: "pointer",
            borderRadius: "8px",
            border: focusedIndex === index ? "3px solid black" : "3px solid transparent",
            
        }

      }
        onClick={() => handleClick(color)}
        onMouseEnter={() => handleMouseEnter(color.hex)}
        onMouseLeave={handleMouseLeave}
        onFocus={() => handleFocus(index)}
        onBlur={handleBlur}
        onKeyDown={(e) => handleKeyDown(e, index)}
        tabIndex={0}
      >
        {selectedColor.hex === color.hex && (
          <span className="color-code">{selectedColor.name || color.hex}</span>
        )}
      </div>
    ))}
  </div>
</div>
    </div>
  )
}

export default ColorPicker