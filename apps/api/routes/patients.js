
const express = require("express");
const router = express.Router();

let patients = [
  {
    id: 1,
    name: "Aarav Sharma",
    age: 32,
    gender: "Male",
    phone: "9876543210",
    condition: "Fever",
  },
  {
    id: 2,
    name: "Priya Verma",
    age: 27,
    gender: "Female",
    phone: "9876543211",
    condition: "Migraine",
  },
];

router.get("/", (req, res) => {
  res.json(patients);
});

router.post("/", (req, res) => {
  const patient = {
    id: Date.now(),
    ...req.body,
  };

  patients.push(patient);
  res.status(201).json(patient);
});

module.exports = router;
