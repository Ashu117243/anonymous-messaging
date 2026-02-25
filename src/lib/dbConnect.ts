import mongoose from "mongoose";

type conectionObject = {
  isConnected?: number;
};

const conection: conectionObject = {};

async function dbConnection(): Promise<void> {
  if (conection.isConnected) {
    console.log("mongodb is connected ");
    return;
  }
  try {
    const db = await mongoose.connect(process.env.MONGODB_URI || "", {});
    conection.isConnected = db.connections[0].readyState;
  } catch (error) {
    console.log("mongoDb connection faied");
    process.exit(1);
  }
}

export default dbConnection;
