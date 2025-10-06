import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

// Import content files
import javascriptContent from "../content/javascript";
// Later add: import reactContent from "../content/react";

export default function Tech() {
  const { techName } = useParams();
  const [sidebarWidth, setSidebarWidth] = useState(220);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedSection, setSelectedSection] = useState("Introduction");

  // Topics with their index
  const topics = {
    javascript: Object.keys(javascriptContent),
    // react: Object.keys(reactContent),
    // node: Object.keys(nodeContent),
    // etc.
  };

  const contentMap = {
    javascript: javascriptContent,
    // react: reactContent,
    // node: nodeContent,
  };

  const sections = topics[techName?.toLowerCase()] || [];
  const currentContent = contentMap[techName?.toLowerCase()] || {};

  useEffect(() => {
    setSelectedSection("Introduction");
  }, [techName]);

  // Drag logic
  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);
  const handleMouseMove = (e) => {
    if (isDragging) setSidebarWidth(Math.max(100, e.clientX));
  };

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  });

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      {techName && (
        <aside
          style={{ width: sidebarWidth }}
          className="bg-gray-800 text-white h-full transition-all duration-200 relative"
        >
          <ul className="space-y-2 p-3">
            {sections.map((section) => (
              <li
                key={section}
                className={`px-3 py-2 rounded cursor-pointer hover:bg-gray-700 transition ${
                  selectedSection === section ? "bg-gray-700" : ""
                }`}
                onClick={() => setSelectedSection(section)}
              >
                {section}
              </li>
            ))}
          </ul>
          <div
            className="absolute top-0 right-0 h-full w-2 cursor-col-resize bg-gray-600 opacity-40 hover:opacity-70"
            onMouseDown={handleMouseDown}
          />
        </aside>
      )}

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto">
        {!techName ? (
          <>
            <h1 className="text-3xl font-bold mb-4">Welcome to Tech Section</h1>
            <p>
              Select a technology from the dropdown menu to explore its topics.
            </p>
          </>
        ) : (
          <div>
            <h1 className="text-2xl font-bold mb-4">
              {techName.toUpperCase()} – {selectedSection}
            </h1>
            <div className="p-4 border rounded-lg shadow">
              {currentContent[selectedSection] || (
                <p>
                  Content for <b>{selectedSection}</b> in <b>{techName}</b>{" "}
                  will appear here.
                </p>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
