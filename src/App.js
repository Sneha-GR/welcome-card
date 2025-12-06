import React from "react";
import "./App.css";

import myPhoto from "./Images/myPhoto.png";

function App() {
  console.log("React app started");

  const userName = "Sneha"; 
  const headingStyle = {
    color: "white",
    fontSize: "28px",
    fontWeight: "bold",
    textAlign: "center",
  };

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div className="card bg-dark p-4 shadow" style={{ width: "28rem" }}>
        
        <h2 style={headingStyle}>
          Welcome to React Learning, {userName}
        </h2>

        <img
          src={myPhoto}
          className="img-fluid mt-3"
          style={{ width: "500px", borderRadius: "10px" }}
        />

        <img
          src="https://png.pngtree.com/thumb_back/fh260/background/20240610/pngtree-computer-of-a-programmer-with-lines-code-of-software-image_15746003.jpg"
          className="img-fluid mt-3 rounded"
        />

        <p className="mt-3 text-muted text-center">
          This is your first card with images and styles!
        </p>
      </div>
    </div>
  );
}

export default App;
