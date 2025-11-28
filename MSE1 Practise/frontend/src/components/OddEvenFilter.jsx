import React, { useState } from "react";

export default function OddEvenFilter() {
    const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    const [filtered, setFiltered] = useState(nums);

    return (
        <div>
            <h3>Odd & Even Filter</h3>
            <p>{filtered.join(", ")}</p>

            <button onClick={() => setFiltered(nums.filter(n => n % 2 === 0))}>Even</button>
            <button onClick={() => setFiltered(nums.filter(n => n % 2 !== 0))}>Odd</button>
            <button onClick={() => setFiltered(nums)}>All</button>
        </div>
    );
}