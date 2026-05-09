const router = require("express").Router();
const Item = require("../models/item.model");

// GET all items
router.get("/", async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

// POST add item
router.post("/add", async (req, res) => {
  try {
    const newItem = new Item(req.body);
    await newItem.save();
    res.json({ message: "Item added!" });
  } catch (err) {
    res.status(400).json(err.message);
  }
});

// GET by ID
router.get("/:id", async (req, res) => {
  const item = await Item.findById(req.params.id);
  res.json(item);
});

module.exports = router;