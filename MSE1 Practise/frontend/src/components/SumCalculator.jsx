import React, { useState, useMemo } from "react";

export default function SquareCalc() {
    const [num, setNum] = useState(0);

    const square = useMemo(() => num * num, [num]);

    //cache
    return (
        <div>
            <input type="number" value={num} onChange={e => setNum(Number(e.target.value))} />
            <p>Square: {square}</p>
        </div>
    );
}

































// import React, { useState, useMemo } from "react";

// export default function SumCalculator() {
//     const [number, setNumber] = useState(0);
//     const [theme, setTheme] = useState("light");

//     const doubleNumber = useMemo(() => number * 2, [number]);

//     return (
//         <div style={{ backgroundColor: theme === "light" ? "white" : "black", color: theme === "light" ? "black" : "white" }}>
//             <input type="number" value={number} onChange={e => setNumber(Number(e.target.value))} />
//             <p>Double: {doubleNumber}</p>
//             <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>Change Theme</button>
//         </div>
//     );
// }


























// import React, { useState, useMemo } from "react";

// export default function SumCalculator() {
//     const [number, setNumber] = useState(0);
//     const [theme, setTheme] = useState("light");

//     // 👇 useMemo caches the result
//     const doubleNumber = useMemo(() => {
//         return number * 2 ^ 6 * 7 + 8 / 6; // pretend this is a slow task
//     }, [number]); // run again only when "number" changes

//     return (
//         <div style={{ height: "100vh", backgroundColor: theme === "light" ? "white" : "black", color: theme === "light" ? "black" : "white" }}>
//             <h2>useMemo Example</h2>
//             <input
//                 type="number"
//                 value={number}
//                 onChange={(e) => setNumber(Number(e.target.value))}
//             />
//             <p>Double: {doubleNumber}</p>

//             <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
//                 Change Theme
//             </button>
//         </div>
//     );
// }

// // Without useMemo
// // Every time you change the theme,
// // React will recalculate number * 2(even if number didn’t change).

// // With useMemo
// // It will reuse the previous result —
// // and only recalculate when the number changes.
