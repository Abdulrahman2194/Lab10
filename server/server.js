const mongoose = require("mongoose");
const app = require("./app");

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Listening on ${PORT}`);
});

async function connect() {
  try {
    await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 });
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error(`MongoDB connection failed: ${err.message}`);
    setTimeout(connect, 5000);
  }
}

if (MONGO_URI) {
  connect();
} else {
  console.warn("MONGO_URI is not set, /api/todos will return 503");
}
