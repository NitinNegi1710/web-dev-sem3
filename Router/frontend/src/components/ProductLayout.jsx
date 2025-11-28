import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

export default function ProductLayout() {
    return (
        <>
            <h2>ProductLayout</h2>
            <nav>
                <NavLink to="electronics">electronics</NavLink>
                <NavLink to="fashion">fashion</NavLink>
            </nav>
            <Outlet />
        </>
    )
}
