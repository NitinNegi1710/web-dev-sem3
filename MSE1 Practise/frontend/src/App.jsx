import Conditional from "./components/Conditional"
import Props from "./components/Props"
import UseState from "./components/UseState"
import './App.css'
import UseEffect from "./components/UseEffect"
import UseContextReact from "./components/UseContextReact"
import PropDrilling from "./components/PropDrilling"

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import About from "./components/Routing/About"
import Home from "./components/Routing/Home"
import Contact from "./components/Routing/Contact"
import Greeting from "./components/Greeting"
import ColorChanger from "./components/ColorChanger"
import SumCalculator from "./components/SumCalculator"
import OddEvenFilter from "./components/OddEvenFilter"
import MapFunction from "./components/MapFunction"
import UserForm from "./components/UserForm"
import UseReducerFun from "./components/UseReducerFun"


function App() {


  return (
    <>
      {/* <Props /> */}
      {/* <Conditional /> */}
      {/* <UseState /> */}
      {/* <UseEffect /> */}
      {/* <UseContextReact /> */}
      {/* <PropDrilling /> */}


      {/* <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </BrowserRouter> */}
      {/* <ColorChanger /> */}
      {/* <Greeting /> */}
      {/* <SumCalculator /> */}
      {/* <OddEvenFilter /> */}
      {/* <MapFunction /> */}
      {/* <UserForm /> */}
      <UseReducerFun />

    </>
  )
}

export default App
