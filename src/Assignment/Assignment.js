import React from 'react';
import wallpaper from '../Images/wallpapper.jpeg';   

const Assignment = () => {
  return (
    <div className="App">
      <h1>Welcome to My First React App</h1>
      <p>This is a simple React boilerplate with text, elements, and an image.</p>
      <button onClick={() => alert("Hello React!")}>Click Me</button>
      <div>
        <img
          src={wallpaper}
          alt="React Example"
          style={{ marginTop: "20px", borderRadius: "10px", width: "300px" }}
        />
      </div>
      <ul style={{ listStyle: "none" }}>
        <li>React is powerful</li>
        <li>React is fast</li>
        <li>React is easy to learn</li>
      </ul>
    </div>
  );
};

export default Assignment;
