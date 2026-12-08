
const express = require("express");
const router = express.Router();

const doctors = [
  { id: 1, name: "Dr. Amit Verma", department: "Cardiology" },
  { id: 2, name: "Dr. Neha Sharma", department: "Neurology" },
  { id: 3, name: "Dr. Raj Malhotra", department: "Orthopedics" },
  { id: 4, name: "Dr. Priya Singh", department: "Pediatrics" },
];

router.get("/", (req, res) => {
  res.json(doctors);
});

module.exports = router;
