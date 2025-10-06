import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Header from "./components/Header";

import Home from "./pages/Home";
import Notes from "./pages/Notes";
import Books from "./pages/Books";
import Tech from "./pages/Tech";
import About from "./pages/About";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Footer from "./components/Footer";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />

          {/* Protected routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/notes" element={<Notes />} />
            <Route path="/books" element={<Books />} />
            <Route path="/tech" element={<Tech />} />
        <Route path="/tech/:techName" element={<Tech />} />
          <Route path="/tech/:techSlug" element={<Tech />} />
            <Route path="/about" element={<About />} />
          </Route>
        </Routes>
         <Footer />
      </Router>
    </AuthProvider>
  );
}
