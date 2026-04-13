import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Matches from "./pages/Matches";
import Ticket from "./pages/Ticket";
import Food from "./pages/Food";
import Payment from "./pages/Payment";
import Cart from "./pages/Cart";
import Chatbot from "./components/Chatbot";

function App() {
  return (
    <BrowserRouter>

      {/* Navbar will show only after login pages */}
      <Routes>

        {/* 🔐 Auth Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 🏠 Main App */}
        <Route path="/home" element={
          <>
            <Navbar />
            <Home />
          </>
        } />

        <Route path="/matches" element={
          <>
            <Navbar />
            <Matches />
          </>
        } />

        <Route path="/ticket/:matchId" element={
          <>
            <Navbar />
            <Ticket />
          </>
        } />

        <Route path="/food/:matchId" element={
          <>
            <Navbar />
            <Food />
          </>
        } />

        <Route path="/payment" element={
          <>
            <Navbar />
            <Payment />
          </>
        } />

        <Route path="/cart" element={
          <>
            <Navbar />
            <Cart />
          </>
        } />

      </Routes>

      <Chatbot />
    </BrowserRouter>
  );
}

export default App;