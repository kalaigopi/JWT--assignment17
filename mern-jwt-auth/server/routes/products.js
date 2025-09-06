import express from "express";
import auth from "../middleware/auth.js";

const router = express.Router();

// simple mock products (assignment only needs a list)
const PRODUCTS = [
  { id: 1, title: "Laptop", price: 799.99 },
  { id: 2, title: "Headphones", price: 99.5 },
  { id: 3, title: "Running Shoes", price: 45.0 }
];

// Protected: must send Authorization: Bearer <token>
router.get("/", auth, (_req, res) => {
  res.json(PRODUCTS);
});

export default router;
