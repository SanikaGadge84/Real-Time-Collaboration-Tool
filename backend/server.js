import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import * as Y from "yjs";

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" },
});

// In-memory storage of Yjs documents
const docs = new Map();

io.on("connection", (socket) => {
  console.log("🔌 User connected:", socket.id);

  socket.on("join-document", ({ docId, username }) => {
    socket.join(docId);
    console.log(`${username} joined ${docId}`);

    // Create Yjs doc if doesn't exist
    if (!docs.has(docId)) {
      docs.set(docId, new Y.Doc());
    }

    const ydoc = docs.get(docId);

    // Send initial state
    const state = Y.encodeStateAsUpdate(ydoc);
    socket.emit("init-document", state);

    // Listen for updates from client
    socket.on("doc-update", (update) => {
      Y.applyUpdate(ydoc, update);
      // Broadcast to everyone except sender
      socket.to(docId).emit("doc-update", update);
    });
  });

  socket.on("disconnect", () => {
    console.log(" User disconnected:", socket.id);
  });
});

server.listen(5000, () => {
  console.log(" Server running on http://localhost:5000");
});
