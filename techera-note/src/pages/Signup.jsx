import React, { useState, useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import Footer from "../components/Footer";

export default function Signup() {
  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    gender: "",
    degree: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    try {
      await signup(form);
      navigate("/notes");
    } catch {
      setError("Signup failed, try again");
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Signup</h2>
      {error && <p className="text-red-500">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="firstName" placeholder="First Name" className="w-full p-2 border rounded" onChange={handleChange} />
        <input name="lastName" placeholder="Last Name" className="w-full p-2 border rounded" onChange={handleChange} />
        <input name="username" placeholder="Username" className="w-full p-2 border rounded" onChange={handleChange} />
        <input type="email" name="email" placeholder="Email" className="w-full p-2 border rounded" onChange={handleChange} />
        <input name="mobile" placeholder="Mobile Number" className="w-full p-2 border rounded" onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" className="w-full p-2 border rounded" onChange={handleChange} />
        <input type="password" name="confirmPassword" placeholder="Confirm Password" className="w-full p-2 border rounded" onChange={handleChange} />

        <select name="gender" className="w-full p-2 border rounded" onChange={handleChange}>
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>

        <select name="degree" className="w-full p-2 border rounded" onChange={handleChange}>
          <option value="">Select Degree</option>
          <option value="btech">B.Tech</option>
          <option value="mtech">M.Tech</option>
          <option value="bsc">B.Sc</option>
          <option value="msc">M.Sc</option>
        </select>

        <button className="w-full py-2 bg-green-600 text-white rounded">Signup</button>
      </form>

      <p className="mt-4 text-center">
        Already have an account?{" "}
        <Link to="/login" className="text-blue-600">Login</Link>
      </p>
      <Footer/> 
    </div>
    
  );
  
}
