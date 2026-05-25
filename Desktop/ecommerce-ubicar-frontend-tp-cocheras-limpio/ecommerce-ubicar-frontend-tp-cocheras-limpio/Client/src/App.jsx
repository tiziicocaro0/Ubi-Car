import "./App.css";
import Home from "./views/Home";
import ProductDetail from "./views/ProductDetail";
import Privacy from "./views/Privacy";
import Terms from "./views/Terms";
import Company from "./views/Company";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import NavBar from "./components/navbar/NavBar";
import Login from "./views/Login";
import Register from "./views/Register";
import { useLocation } from "react-router-dom";
import MyProfile from "./views/MyProfile";
import { Navigate } from "react-router-dom";
import Cart from "./components/cart/Cart.jsx"



function App() {

const location = useLocation();

const [user, setUser] = useState(null);


const hideNavbarRoutes = ["/login", "/registro"];
  const shouldShowNavbar = !hideNavbarRoutes.includes(location.pathname);

  return (
    
     <>
      {shouldShowNavbar && (
        <NavBar user={user} setUser={setUser} />
      )}

      <Routes>
       <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/registro" element={<Register />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/mi-perfil" element={
          user ? (
            <MyProfile user={user} setUser={setUser}/>
          ) : (
            <Navigate to="/login" />
          )
        } />
        <Route path="/privacidad" element={<Privacy />} />
        <Route path="/terminos" element={<Terms />} />
        <Route path="/empresa" element={<Company />} /> 

        <Route path="/carrito" element={<Cart />} />
      </Routes>
    
    </>
  );
}

export default App;
