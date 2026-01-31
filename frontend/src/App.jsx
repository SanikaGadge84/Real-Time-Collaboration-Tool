import { useState } from "react";
import Join from "./components/Join";
import Editor from "./components/Editor";

export default function App() {
  const [joined, setJoined] = useState(false);
  const [username, setUsername] = useState("");
  const [docId, setDocId] = useState("");

  if (!joined) {
    return (
      <Join
        setJoined={setJoined}
        setUsername={setUsername}
        setDocId={setDocId}
      />
    );
  }

  return <Editor username={username} docId={docId} />;
}
