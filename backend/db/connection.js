import { MongoClient, ServerApiVersion } from "mongodb";

const URI = "mongodb://mongo:27017"; // use Docker service name as host
const client = new MongoClient(URI, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

let db;

try {
  // Connect to MongoDB
  await client.connect();

  // Confirm successful connection
  await client.db("admin").command({ ping: 1 });
  console.log("✅ Connected to MongoDB successfully!");

  // Select your DB
  db = client.db("employees");
} catch (err) {
  console.error("❌ MongoDB connection error:", err.message);
  process.exit(1); // Exit app if DB fails
}

export default db;

