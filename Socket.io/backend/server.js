import { log } from "console";
import { Socket } from "dgram";
import { create } from "domain";
import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

io.on("connection", (socket) => {
  console.log("user connnexted:", socket.id);

  socket.on("send-message", (data) => {
    io.emit("revice-message", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected :", socket.id);
  });
});

server.listen(3000, () => console.log("server listing on port 3000"));
