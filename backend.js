
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json({ limit: "20kb" }));
app.use(express.static(__dirname));

// Enquiry storage
const DATA_DIR = path.join(__dirname, "data");
const DATA_FILE = path.join(DATA_DIR, "enquiries.json");

// Read existing enquiries
function readEnquiries() {

  try {

    if (!fs.existsSync(DATA_FILE)) {
      return [];
    }

    return JSON.parse(
      fs.readFileSync(DATA_FILE, "utf8")
    );

  } catch (error) {

    console.error(error);
    return [];

  }

}


// Receive new client enquiries
app.post("/api/enquiries", (req, res) => {

  const {
    fullName,
    phone,
    email,
    service,
    preferredDate,
    message
  } = req.body || {};

  // Validate required fields
  if (!fullName || !phone || !service || !message) {

    return res.status(400).json({
      success: false,
      message: "Please complete all required fields."
    });

  }

  const newEnquiry = {

    id: "ENQ-" + Date.now(),

    fullName: String(fullName).trim(),
    phone: String(phone).trim(),
    email: String(email || "").trim(),
    service: String(service).trim(),
    preferredDate: String(preferredDate || "").trim(),
    message: String(message).trim(),

    receivedAt: new Date().toISOString()

  };

  // Create storage folder if missing
  fs.mkdirSync(DATA_DIR, { recursive: true });

  const enquiries = readEnquiries();

  enquiries.push(newEnquiry);

  // Save enquiries
  fs.writeFileSync(
    DATA_FILE,
    JSON.stringify(enquiries, null, 2)
  );

  res.status(201).json({

    success: true,
    message: "Enquiry successfully received.",
    enquiryId: newEnquiry.id

  });

});


// Server health check
app.get("/api/health", (req, res) => {

  res.json({
    status: "Hospital server is running"
  });

});


// Start server
app.listen(PORT, () => {

  console.log(
    `Hospital website running at http://localhost:${PORT}`
  );

});
