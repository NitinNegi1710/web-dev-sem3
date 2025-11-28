import React from "react";

export default function MapFunction() {
    const names = ["Aashi", "Madamji", "Prasanna", "Jeet"];

    const filteredNames = names.filter(name => name.startsWith("P"));
    return (
        <div>
            <h2>Name List</h2>
            <h3>
                {filteredNames.map((name, index) => (
                    <li key={index}>{name}</li>
                ))}
            </h3>
        </div>
    );
}