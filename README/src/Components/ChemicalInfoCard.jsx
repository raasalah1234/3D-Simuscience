// src/Components/ChemicalInfoCard.jsx
import React from "react";
import chemicals from "../Data/knowledge_visual.json";

const ChemicalInfoCard = ({ chemicalName, position }) => {
  if (!chemicalName) return null;

  const chemical = chemicals[chemicalName];
  if (!chemical) return null;

  const style = {
    position: "absolute",
    top: position?.y || 0,
    left: position?.x || 0,
    backgroundColor: "white",
    border: "1px solid #ccc",
    padding: "10px",
    borderRadius: "8px",
    boxShadow: "0 0 10px rgba(0,0,0,0.3)",
    pointerEvents: "none",
    zIndex: 100,
    minWidth: "120px",
  };

  return (
    <div style={style}>
      <h4>{chemicalName}</h4>
      <p>State: {chemical.state}</p>
      <p>Color: {chemical.color}</p>
      {chemical.toxicity === "high" && <p style={{color:"red"}}>☠️ Toxic</p>}
    </div>
  );
};

export default ChemicalInfoCard;