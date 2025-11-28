import React, { useState, useEffect } from 'react'

export default function UseEffect() {
    const [count, setCount] = useState(0);

    //Runs once on mount (componentDidMount)
    useEffect(() => {
        console.log("Mounted (runs once)");
    }, []);

    // Runs on every render (componentDidUpdate without condition)
    useEffect(() => {
        console.log("Runs on every render");
    });

    // Runs when count changes
    useEffect(() => {
        console.log("Count changed:", count);
    }, [count]);

    // Cleanup example (like componentWillUnmount)
    useEffect(() => {
        return () => {
            console.log("Cleanup before unmount or before next run");
        };
    }, []);

    return (
        <>
            <h2>Count : {count}</h2>
            <button onClick={() => setCount(count + 1)}>Increment</button>
        </>
    )
}