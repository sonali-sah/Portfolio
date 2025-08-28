import React from "react";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 p-4 fixed w-full z-50">
      <div className="container mx-auto flex justify-between items-center text-white">
        <h1 className="text-2xl font-bold">Sonali Kumari</h1>
        <div className="space-x-4">
          <a href="#about" className="hover:text-purple-500">About</a>
          <a href="#skills" className="hover:text-purple-500">Skills</a>
          <a href="#projects" className="hover:text-purple-500">Projects</a>
          <a href="#contact" className="hover:text-purple-500">Contact</a>
        </div>
      </div>
    </nav>
  );
}
