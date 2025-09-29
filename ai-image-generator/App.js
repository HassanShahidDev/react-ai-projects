import React, { useState } from "react";
import "./App.css";

function App() {
  const [prompt, setPrompt] = useState("");
  const [image, setImage] = useState("");

  const generateImage = async () => {
    if (!prompt) return;

    // GET YOUR OWN API KEY from OpenAI or HuggingFace
    // Example API call (commented out)
    /*
    const res = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer YOUR_API_KEY"
      },
      body: JSON.stringify({ prompt, n:1, size:"256x256" })
    });
    const data = await res.json();
    setImage(data.data[0].url);
    */

    // TEMP DEMO IMAGE (without API)
    setImage("https://via.placeholder.com/256.png?text=AI+Image");
  };

  return (
    <div className="container">
      <h1>AI Image Generator</h1>
      <input
        type="text"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter image prompt..."
      />
      <button onClick={generateImage}>Generate</button>
      {image && <img src={image} alt="Generated" />}
    </div>
  );
}

export default App;
