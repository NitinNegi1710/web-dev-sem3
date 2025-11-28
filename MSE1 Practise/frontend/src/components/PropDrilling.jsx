import React from "react";

export default function PropDrillingReact() {
    const message = "maafi krdo ji from prop drilling"; // value to pass down

    return <Parent user={message} />; // pass as prop
}

function Parent({ user }) {
    return <Child user={user} />; // again pass down
}

function Child({ user }) {
    return <GrandChild user={user} />; // again pass down
}

function GrandChild({ user }) {
    return <h1>Hello, {user}!</h1>; // finally use it
}
