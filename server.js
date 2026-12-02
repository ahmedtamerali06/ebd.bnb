// ebd bn'b: the listings API (Lab 5 - MongoDB & Mongoose)

import express from "express";
import { connectDB } from "./db.js";

import {
  handleGetAll,
  handleGetOne,
  handleCreate,
  handleUpdate,
  handleDelete,
} from "./controllers/listingController.js";

import dns from "node:dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);


const app = express();

// ========== MIDDLEWARE ==========

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

app.use(express.json());

// ========== DATABASE ==========



// ========== MODEL ==========



// ========== CONTROLLERS ==========



// ========== ROUTES ==========

app.get("/", (req, res) => {
  res.send("Welcome to ebd bn'b");
});

app.get("/api/listings", handleGetAll);
app.get("/api/listings/:id", handleGetOne);
app.post("/api/listings", handleCreate);
app.put("/api/listings/:id", handleUpdate);
app.delete("/api/listings/:id", handleDelete);

// ========== START ==========

await connectDB();

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});