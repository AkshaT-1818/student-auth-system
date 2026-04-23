const express = require("express");
const router = express.Router();
const Grievance = require("../models/Grievance");

// CREATE
router.post("/", async (req, res) => {
  const data = await Grievance.create(req.body);
  res.json(data);
});

// GET ALL
router.get("/", async (req, res) => {
  const data = await Grievance.find();
  res.json(data);
});

// GET BY ID
router.get("/:id", async (req, res) => {
  const data = await Grievance.findById(req.params.id);
  res.json(data);
});

// UPDATE
router.put("/:id", async (req, res) => {
  const data = await Grievance.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(data);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Grievance.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

// SEARCH
router.get("/search/:title", async (req, res) => {
  const data = await Grievance.find({
    title: { $regex: req.params.title, $options: "i" }
  });
  res.json(data);
});

module.exports = router;