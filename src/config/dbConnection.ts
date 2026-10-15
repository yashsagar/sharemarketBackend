import mongoose from "mongoose";

export const connectDBs = async (): Promise<{
  mainDB: mongoose.Connection;
  tempDB: mongoose.Connection;
}> => {
  try {
    const [mainDB, tempDB] = await Promise.all([
      mongoose
        .createConnection("mongodb://127.0.0.1:27017/shareMarket")
        .asPromise(),
      mongoose.createConnection("mongodb://127.0.0.1:27017/temp").asPromise(),
    ]);

    console.log("mainDB connected");
    console.log("tempDB connected");

    return { mainDB, tempDB };
  } catch (error) {
    const err = error as Error;
    console.error("Connection failed:", err.message);
    process.exit(1);
  }
};

const { mainDB, tempDB } = await connectDBs();
export { mainDB, tempDB };
