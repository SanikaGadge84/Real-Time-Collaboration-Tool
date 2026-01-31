import { useState } from "react";
import "./Join.css";

export default function Join({ setJoined, setUsername, setDocId }) {
  const [name, setName] = useState("");
  const [doc, setDoc] = useState("");

  const join = () => {
    if (!name.trim() || !doc.trim()) {
      alert("All fields are required");
      return;
    }
    setUsername(name);
    setDocId(doc);
    setJoined(true);
  };

  return (
    <div className="join-page">
      <div className="join-card">
        <h2>Collaborative Editor</h2>

        <input
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Document ID"
          value={doc}
          onChange={(e) => setDoc(e.target.value)}
        />

        <button onClick={join}>Join Document</button>
      </div>
    </div>
  );
}
