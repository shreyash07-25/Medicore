
const express = require("express");
const router = express.Router();

let appointments = [
  {
    id: 1,
    patient: "Aarav Sharma",
    doctor: "Dr. Amit Verma",
    date: "2026-12-08",
    time: "10:00 AM",
    status: "Confirmed",
  },
  {
    id: 2,
    patient: "Priya Verma",
    doctor: "Dr. Neha Sharma",
    date: "2026-12-08",
    time: "11:30 AM",
    status: "Confirmed",
  },
];

router.get("/", (req, res) => {
  res.json(appointments);
});

router.post("/", (req, res) => {
  const appointment = {
    id: Date.now(),
    ...req.body,
    status: "Confirmed",
  };

  appointments.push(appointment);
  res.status(201).json(appointment);
});

module.exports = router;
