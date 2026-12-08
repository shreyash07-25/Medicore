
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "MediCore API is running" });
});

app.use("/api/patients", require("./routes/patients"));
app.use("/api/doctors", require("./routes/doctors"));
app.use("/api/appointments", require("./routes/appointments"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`MediCore API running on port ${PORT}`);
});
