import { MongoMemoryServer } from "mongodb-memory-server";

async function startDB() {
  try {
    const mongod = await MongoMemoryServer.create({
      instance: {
        port: 27017,
        dbName: "projmanage",
        ip: "127.0.0.1"
      }
    });
    console.log(`MongoMemoryServer successfully started on: ${mongod.getUri()}`);
    
    // Keep the process alive
    process.on("SIGINT", async () => {
      await mongod.stop();
      process.exit(0);
    });
  } catch (error) {
    console.error("Failed to start MongoMemoryServer:", error);
    process.exit(1);
  }
}

startDB();
