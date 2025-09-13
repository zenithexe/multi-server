import mongoose from "mongoose";

// Direct mongoose connections - no Fastify registration needed
export const db1Connection = mongoose.createConnection(
  "mongodb://localhost:27017/db1"
);
export const db2Connection = mongoose.createConnection(
  "mongodb://localhost:27017/db2"
);

// Connection event handlers
db1Connection.on("connected", () => {
  console.log("Connected to DB1");
});

db1Connection.on("error", (err) => {
  console.error("DB1 connection error:", err);
});

db2Connection.on("connected", () => {
  console.log("Connected to DB2");
});

db2Connection.on("error", (err) => {
  console.error("DB2 connection error:", err);
});

// Function to initialize all connections
export const initializeDBConnections = async (): Promise<void> => {
  try {
    await Promise.all([db1Connection.asPromise(), db2Connection.asPromise()]);
    console.log("All database connections established");
  } catch (error) {
    console.error("Failed to connect to databases:", error);
    throw error;
  }
};

// Function to close all connections
export const closeDBConnections = async (): Promise<void> => {
  try {
    await Promise.all([db1Connection.close(), db2Connection.close()]);
    console.log("All database connections closed");
  } catch (error) {
    console.error("Error closing database connections:", error);
    throw error;
  }
};
