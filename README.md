Company: CODTECH IT SOLUTIONS

Name: SANIKA GADGE

Intern ID: CTISAK69

Domain: MERN Stack Development

Duration: 4 Weeks

Mentor: NEELA SANTOSH

# About the Project

This is a Real-Time Collaborative Text Editor built using React, Quill, Yjs, and WebSockets that allows multiple users to edit the same document simultaneously. Changes made by one user are instantly reflected for all connected users in real time.

I created this project to understand how real-time systems work, how multiple clients can stay synchronized over a network, and how collaborative applications like Google Docs are implemented at a basic level. Before this project, I had mainly worked on individual, single-user applications. This project helped me understand concepts such as CRDTs (Conflict-free Replicated Data Types), WebSocket communication, and real-time state synchronization.

The editor uses Quill as the rich text editor, Yjs for real-time document synchronization, and a WebSocket backend to connect multiple clients editing the same document.

# Technologies Used

## Frontend

React.js – Used to build the user interface and manage component state

Quill.js – Rich text editor for document editing

Yjs – CRDT-based library for real-time collaboration

y-quill – Binds Yjs document state with the Quill editor

y-websocket (client) – Connects the editor to the WebSocket server

CSS – Basic styling for the editor UI

## Backend

Node.js – Runtime environment

WebSocket (y-websocket server) – Enables real-time communication between clients

Yjs (server-side) – Manages shared document state

# Features

Real-time collaborative text editing

Multiple users can join the same document using a document ID

Instant synchronization of text changes across all connected users

Rich text editing with formatting support

WebSocket-based communication for low-latency updates

Simple and clean editor interface

# How the Application Works

The user enters a username and document ID.

Users with the same document ID join the same collaborative session.

The frontend initializes a Quill editor.

A Yjs document is created to manage shared state.

The frontend connects to the WebSocket server using y-websocket.

All changes made in the editor are:

Stored in the Yjs document

Broadcast to other connected users

Other users receive updates instantly without conflicts.

When a user disconnects, the session continues for others.

# Where This Application Can Be Used

Collaborative note-taking

Real-time document editing

Team brainstorming sessions

Learning real-time system design

Understanding collaborative application architecture

Academic and learning-based projects

# What I Learned From This Project

How real-time collaboration works using WebSockets

How CRDTs (Yjs) resolve conflicts automatically

How to integrate Quill with collaborative data models

How frontend and backend communicate in real time

How to manage shared state across multiple users

How to structure a real-time full-stack application

How to handle cleanup and connection lifecycle events

How collaborative tools like Google Docs work internally

# Limitations

No user authentication system

Documents are identified only by document ID

No persistent database storage (documents are in-memory)

No access control (anyone with document ID can join)

Basic UI without advanced styling

# Future Improvements

Add user authentication and authorization

Persist documents using a database

Add document history and versioning

Improve UI/UX and editor styling

Show active users in the document

Add cursor indicators for collaborators

Deploy backend to a cloud server

# Final Note

This project helped me gain a strong understanding of real-time collaborative systems and how multiple users can safely edit the same document without conflicts. It strengthened my knowledge of WebSockets, CRDTs, and real-time frontend–backend communication, and prepared me for building more advanced collaborative and distributed applications in the future.

<img width="1856" height="894" alt="Image" src="https://github.com/user-attachments/assets/b025ffee-a08c-47ba-a3db-8aaf49cc00af" />
