import React, { createContext, useContext } from "react";
const aashiContext = createContext(); // create context

export default function UseContextReact() {
    return (
        // context provider to pass value to context

        <aashiContext.Provider value="kjhgjkhkhkjh">
            <Parent />
        </aashiContext.Provider>
    );
}

function Parent() {
    return <Child />;
}

function Child() {
    return <GrandChild />;
}

//using the context provided value
function GrandChild() {
    const user = useContext(aashiContext);
    return <h1>Hello, {user}!</h1>;
}
