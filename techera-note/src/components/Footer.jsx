import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left - Logo */}
        <div className="flex flex-col items-start">
          <h2 className="text-2xl font-bold text-white">TechEra-Note</h2>
          <p className="mt-2 text-gray-400">
            Your personal hub for notes, books & tech updates.
          </p>
        </div>

        {/* Middle - Address */}
        <div className="flex flex-col items-center text-center">
          <h3 className="text-lg font-semibold text-white mb-2">Contact</h3>
          <p>123, Knowledge Street</p>
          <p>Pune, India - 411001</p>
          <p>Email: support@techera.com</p>
        </div>

        {/* Right - Socials */}
        <div className="flex flex-col items-end">
          <h3 className="text-lg font-semibold text-white mb-2">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="https://facebook.com" className="hover:text-white"><FaFacebookF /></a>
            <a href="https://twitter.com" className="hover:text-white"><FaTwitter /></a>
            <a href="https://instagram.com" className="hover:text-white"><FaInstagram /></a>
            <a href="https://linkedin.com" className="hover:text-white"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      {/* Bottom Strip */}
      <div className="bg-gray-800 py-4">
        <p className="text-center text-sm text-gray-400">
          © {new Date().getFullYear()} TechEra-Note. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
