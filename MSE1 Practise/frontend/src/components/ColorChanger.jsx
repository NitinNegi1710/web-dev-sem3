import React, { useState } from "react";

export default function ColorChanger() {
    const [bgColor, setBgColor] = useState("white");

    return (
        <div
            style={{
                backgroundColor: bgColor,
                height: "100vh",
                // width: "100vw",
                // display: "flex",
                // flexDirection: "column",
                // justifyContent: "center",
                // alignItems: "center",
            }}
        >
            <h2>Change Background Color</h2>
            <div>
                <button onClick={() => setBgColor("red")}>Red</button>
                <button onClick={() => setBgColor("green")}>Green</button>
                <button onClick={() => setBgColor("blue")}>Blue</button>
            </div>
        </div>
    );
}