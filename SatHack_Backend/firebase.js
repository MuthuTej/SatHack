import admin from "firebase-admin";
import fs from "fs";

let serviceAccount;

if (process.env.NODE_ENV === "production") {
  // In production (Render): use environment variable
  serviceAccount = JSON.parse(process.env.SERVICE_ACCOUNT);
} else {
  // In development: read from local JSON file
  const filePath = "./serviceAccountKey.json";
  if (fs.existsSync(filePath)) {
    serviceAccount = JSON.parse(fs.readFileSync(filePath, "utf8"));
  } else {
    console.error("❌ serviceAccountKey.json not found in development mode.");
    process.exit(1);
  }
}

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    databaseURL: "https://sathack-7d9d8-default-rtdb.firebaseio.com/",
  });
}

const db = admin.database();
export default db;
