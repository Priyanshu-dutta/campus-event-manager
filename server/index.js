require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

const events = [
    { id: 1, title: "Hackathon Kickoff", venue: "Main Auditorium", capacity: 200 },
    { id: 2, title: "Design Workshop", venue: "Lab 3", capacity: 40 },
    { id: 3, title: "Cultural Fest Auditions", venue: "Open Amphitheatre", capacity: 100 },
];

app.get("/", (req, res) => {
    res.json({ message: "Campus Event Manager API is running" });
});

app.get("/api/events", (req, res) => {
    res.json(events);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});