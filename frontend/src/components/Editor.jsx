import { useEffect, useRef } from "react";
import Quill from "quill";
import { QuillBinding } from "y-quill";
import * as Y from "yjs";
import { WebsocketProvider } from "y-websocket";
import "quill/dist/quill.snow.css";

export default function Editor({ username, docId }) {
  const editorRef = useRef(null);

  useEffect(() => {
    // Initialize Quill
    const quill = new Quill(editorRef.current, {
      theme: "snow",
      placeholder: "Start typing...",
    });

    // Initialize Yjs document
    const ydoc = new Y.Doc();
    const provider = new WebsocketProvider("ws://localhost:5000", docId, ydoc);

    const ytext = ydoc.getText("quill");

    // Bind Yjs text to Quill editor
    const binding = new QuillBinding(ytext, quill);

    return () => {
      provider.disconnect();
      ydoc.destroy();
    };
  }, [docId]);

  return (
    <div>
      <h3>Document: {docId}</h3>
      <div ref={editorRef} style={{ height: "400px", background: "white" }} />
    </div>
  );
}
