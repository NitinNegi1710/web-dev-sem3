import { createContext, useContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Notes from './Notes'
import { ThemeContext } from './ThemeContext'

function App() {
  //const [theme, setTheme] = createContext("Light");

  return (
    <>
      <ThemeContext.Provider value={"dark"}>
        <div>
          <Notes />
        </div>
      </ThemeContext.Provider>
    </>
  )
}

export default App
