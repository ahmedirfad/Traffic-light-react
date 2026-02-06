import React, { useState, useEffect } from "react";

export default function App() {
  const [active, setActive] = useState("red");

  useEffect(() => {
    const order = ["red", "yellow", "green"];
    let index = 0;

    const timer = setInterval(() => {
      setActive(order[index % 3]);
      index++;
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  const lightStyle = (color) => ({
    width: 80,
    height: 80,
    borderRadius: "50%",
    backgroundColor: color,
    margin: "15px auto",
    opacity: active === color ? 1 : 0.3,
    boxShadow: active === color ? `0 0 25px ${color}` : "none",
    transition: "0.3s",
  });

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: 60,
        fontFamily: "sans-serif",
      }}
    >
      <h2>🚦 Auto Traffic Light</h2>

      <div
        style={{
          background: "black",
          padding: 20,
          width: 120,
          margin: "auto",
          borderRadius: 20,
        }}
      >
        <div style={lightStyle("red")} />
        <div style={lightStyle("yellow")} />
        <div style={lightStyle("green")} />
      </div>
    </div>
  );
}
