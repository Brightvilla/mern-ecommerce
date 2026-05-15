import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";

function App() {
  const [token, setToken] = useState(() => localStorage.getItem("token"));

  const handleLogin = (t) => {
    localStorage.setItem("token", t);
    setToken(t);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("cart");
    setToken(null);
  };

  const PrivateRoute = ({ children }) =>
    token ? children : <Navigate to="/login" replace />;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<PrivateRoute><Navbar onLogout={handleLogout} /><Home /></PrivateRoute>} />
        <Route path="/cart" element={<PrivateRoute><Navbar onLogout={handleLogout} /><Cart /></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
