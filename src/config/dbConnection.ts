import mongoose from "mongoose";

const waitForConnection = (
  connection: mongoose.Connection,
  name: "mainDB" | "TempDB",
) => {
  return new Promise((resolve, reject) => {
    // ✅ handle already connected case
    if (connection.readyState === 1) {
      console.log(`${name} DB connected`);
      return resolve(connection);
    }

    connection.once("connected", () => {
      console.log(`${name} DB connected`);
      resolve(connection);
    });

    connection.once("error", (error) => {
      reject(error);
    });
  });
};

export const connectDBs = async (): Promise<{
  mainDB: mongoose.Connection;
  tempDB: mongoose.Connection;
}> => {
  try {
    const [mainDB, tempDB] = (await Promise.all([
      (() => {
        const mainDB = mongoose.createConnection(
          "mongodb://127.0.0.1:27017/shareMarket",
        );

        return waitForConnection(mainDB, "mainDB");
      })(),

      (() => {
        const tempDB = mongoose.createConnection(
          "mongodb://127.0.0.1:27017/temp",
        );

        return waitForConnection(tempDB, "TempDB");
      })(),
    ])) as [mongoose.Connection, mongoose.Connection];

    return { mainDB, tempDB };
  } catch (error) {
    const err = error as Error;
    console.error("Connection failed:", err.message);
    process.exit(1);
  }
};

const { mainDB, tempDB } = await connectDBs();
export { mainDB, tempDB };
