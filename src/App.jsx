import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./Home"
import Register from "./Register"
import Login from "./Login"
import Navigation from "./Navigation"
import { useState } from "react"
import Logout from "./Logout"
import PrivateRoute from "./privateRoute"
import Profile from "./Profile"

function App() {

  const [token,setToken] = useState(localStorage.getItem("token"))
  
  return (
    <BrowserRouter>
      <Navigation token = {token} />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/home" element={<Home />}></Route>
        <Route path="/register" element={<Register />}></Route>
        <Route path="/login" element={<Login setToken={setToken} />}></Route>
        <Route element={<PrivateRoute token={token} />}>
          <Route path="/profile" element={<Profile token={token} />}></Route>
        </Route>
        <Route path="/logout" element={<Logout setToken={setToken} />}></Route>
      </Routes>
    </BrowserRouter>
  )

}

export default App