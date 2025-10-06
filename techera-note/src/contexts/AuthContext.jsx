import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  // Signup with extra fields
  const signup = async (form) => {
    // Step 1: Register with email & password
    const res = await fetch("http://localhost:5000/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: form.email, password: form.password }),
    });

    if (!res.ok) throw new Error("Signup failed");

    const data = await res.json(); // { accessToken, user }

    // Step 2: Update profile with extra fields
    await fetch(`http://localhost:5000/users/${data.user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName: form.firstName,
        lastName: form.lastName,
        username: form.username,
        mobile: form.mobile,
        gender: form.gender,
        degree: form.degree,
      }),
    });

    // Step 3: Fetch updated user profile
    const userRes = await fetch(`http://localhost:5000/users/${data.user.id}`);
    const fullUser = await userRes.json();

    const finalData = { ...data, user: fullUser };
    localStorage.setItem("user", JSON.stringify(finalData));
    setUser(finalData);
  };

  // Login
  const login = async (email, password) => {
    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) throw new Error("Invalid login");

    const data = await res.json(); // { accessToken, user }

    // Fetch full user profile
    const userRes = await fetch(`http://localhost:5000/users/${data.user.id}`);
    const fullUser = await userRes.json();

    const finalData = { ...data, user: fullUser };
    localStorage.setItem("user", JSON.stringify(finalData));
    setUser(finalData);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
