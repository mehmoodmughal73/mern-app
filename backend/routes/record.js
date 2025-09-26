// backend/routes/record.js

import express from "express";
import db from "../db/connection.js";
import { ObjectId } from "mongodb"; // ✅ required for _id operations

const router = express.Router();

// GET all records
router.get("/", async (req, res) => {
  try {
    const collection = db.collection("records");
    const records = await collection.find({}).toArray();
    res.status(200).json(records);
  } catch (err) {
    console.error("Error fetching records:", err);
    res.status(500).send("Error fetching records");
  }
});

// PUT: Update a record
router.put("/:id", async (req, res) => {
  try {
    const query = { _id: new ObjectId(req.params.id) };
    const updates = {
      $set: {
        name: req.body.name,
        position: req.body.position,
        level: req.body.level,
      },
    };

    const collection = db.collection("records");
    const result = await collection.updateOne(query, updates);
    res.status(200).send(result); // ✅ status first, then send
  } catch (err) {
    console.error("Error updating record:", err);
    res.status(500).send("Error updating record");
  }
});

// DELETE: Delete a record
router.delete("/:id", async (req, res) => {
  try {
    const query = { _id: new ObjectId(req.params.id) };
    const collection = db.collection("records");
    const result = await collection.deleteOne(query);
    res.status(200).send(result); // ✅ status first, then send
  } catch (err) {
    console.error("Error deleting record:", err);
    res.status(500).send("Error deleting record");
  }
});

export default router;

