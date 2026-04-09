import mongoose from "mongoose";

const { DB_NAME, DB_HOSTNAME, DB_PORT } = process.env;
const CONNECTION_URI = `mongodb://${DB_HOSTNAME}:${DB_PORT}/${DB_NAME}`;

export async function connectDB() {
  if (DB_NAME && DB_HOSTNAME && DB_PORT) {
    mongoose.connection.on("error", (err) => {
      console.error("Error: Could not connect to mongoDB", err);
    });
    console.log("Mongoose is connection.....");
    return mongoose.connect(CONNECTION_URI, {
      appName: DB_NAME,
      maxPoolSize: 50,
    });
  }
  throw new Error(
    `Missing env variables needed to connect to mongoDB: ${DB_HOSTNAME}, ${DB_PORT}, ${DB_NAME}`,
  );
}

export async function disconnectDB() {
  return await mongoose.disconnect();
}
