import React from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Home() {
    return (
        <nav>
            <Link to="/">Home</Link>
            <NavLink to="/about" style={({ isActive }) => ({ color: isActive ? "red" : "black" })}>
                About
            </NavLink>
            <Link to="/contact">Contact</Link>
        </nav>

    )
}
