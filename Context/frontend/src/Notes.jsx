import React, { useContext } from 'react'
import { ThemeContext } from './ThemeContext'

export default function Notes() {

    const [theme, setTheme] = useContext(ThemeContext)
    return (
        <div>
            <h2>Context API</h2>
            <p>suppose a grandchild wants some data from parent, so it sends the data from parent to child and then to grand child</p>
            <p>this is an issue, because give data to the child is of no need</p>
            <p>to solve this issue, CONTEXT is used</p>
            <p>example : light dark theme used in all components</p>
            <p>this is one of the solution to prop drilling, where data is sent to multiple childs</p>

            <h3>here we have created a parent</h3>
            <p>now this parent is defined in app</p>
            <p>and it is embeeded in Notes for its funciton to work properly</p>
        </div>
    )
}


