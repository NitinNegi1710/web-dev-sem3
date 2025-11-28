import { BrowserRouter, Routes, Route, Link, NavLink } from "react-router-dom"
import ProductLayout from "./components/ProductLayout"

function Home() {
  return (
    <h1>HomePage</h1>
  )
}

function Product() {
  return (
    <h1>Product Page</h1>
  )
}

function Electronics() {
  return (
    <>
      <h1>electronics Page</h1>
      <p>hey there</p>
    </>
  )
}

function Error() {
  return (
    <h1>Error Not found</h1>
  )
}

function NavBar() {
  return (
    <>
      <nav>
        <Link to="/about">About</Link>
        <h2>slkdfjlksdj</h2>
        <br />
        {/* <NavLink to="/contact" style=
          ({ isActive }) => ({ color: isActive ? "green" : "black" })
        }>Contact</NavLink> */}


        <NavLink to="/contact" className={
          ({ isActive }) => (isActive ? "red" : "blue")
        }>Contact</NavLink>


        <br />
        <Link to="/home">Home</Link>
        <br />
      </nav>
    </>
  )
}





function App() {
  return (
    <>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/productlayout" element={<ProductLayout />}>
            <Route path="electronics" element={<Electronics />} />
          </Route>
        </Routes>
      </BrowserRouter>
      {/* <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/product" element={<Product />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Error />} />
        </Routes>
      </BrowserRouter> */}

    </>
  )
}

export default App
