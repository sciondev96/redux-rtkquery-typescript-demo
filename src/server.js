// server.js

const express = require("express");
const cors = require("cors");

const app = express();

// Configure CORS with more specific options
app.use(
  cors({
    origin: true, // Allow all origins
    credentials: true, // Allow credentials
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  })
);

app.use(express.json());

let storedData = [
  {
    name: "Create User Bot",
    description: "Create user in Active Directory",
    botType: "Python Runbook",
  },
  {
    name: "Create Ticket Bot",
    description: "Create incident in ServiceNow",
    botType: "Powershell Runbook",
  },
  {
    name: "RCA Bot",
    description: "Find root cause of incident",
    botType: "Python Runbook",
  },
  {
    name: "Account Reset Wizard",
    description: "Reset account credentials",
    botType: "Python Runbook",
  },
  {
    name: "Reassign Ticket Bot",
    description: "Reassign ticket to new owner",
    botType: "ServiceNow Bot",
  },
  {
    name: "Restart Service Bot",
    description: "Restart service in Dev Environment",
    botType: "Powershell Runbook",
  },
];

let ticketData = [
  {
    id: 1,
    title: "Ticket 1",
    description: "Ticket 1 description",
    status: "Open",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 2,
    title: "Ticket 2",
    description: "Ticket 2 description",
    status: "Closed",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 3,
    title: "Ticket 3",
    description: "Ticket 3 description",
    status: "Open",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 4,
    title: "Ticket 4",
    description: "Ticket 4 description",
    status: "Closed",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

// Simple health check endpoint
app.get("/", (req, res) => {
  res.json({ message: "Server is running!" });
});

// Endpoint to get data with filtering
app.get("/api/bots", (req, res) => {
  try {
    let filters = {};
    if (req.query.filter) {
      try {
        filters = JSON.parse(req.query.filter);
      } catch (parseError) {
        console.error("Error parsing filter:", parseError);
      }
    }

    const { name, description, botType } = filters;

    let filteredData = [...storedData];

    // Apply filters
    if (name && name.trim() !== "") {
      filteredData = filteredData.filter((bot) =>
        bot.name.toLowerCase().includes(name.toLowerCase())
      );
    }

    if (description && description.trim() !== "") {
      filteredData = filteredData.filter((bot) =>
        bot.description.toLowerCase().includes(description.toLowerCase())
      );
    }

    if (botType && botType.trim() !== "") {
      filteredData = filteredData.filter((bot) =>
        bot.botType.toLowerCase().includes(botType.toLowerCase())
      );
    }

    console.log("Filtered data count:", filteredData.length);
    res.json(filteredData);
  } catch (error) {
    console.error("Server error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Endpoint to get all tickets
app.get("/api/tickets", (req, res) => {
  res.json(ticketData);
});

// Endpoint to get ticket details
app.get("/api/tickets/:ticketId", (req, res) => {
  const { ticketId } = req.params;
  const ticket = ticketData.find((t) => String(t.id) === String(ticketId));
  if (ticket) {
    res.json(ticket);
  } else {
    res.status(404).json({ error: "Ticket not found" });
  }
});

// Endpoint to add a new bot
app.post("/api/bots", (req, res) => {
  try {
    storedData.push(req.body);
    res.json(storedData);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Try accessing: http://localhost:${PORT}/api/bots`);
});
