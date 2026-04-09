import { connectDB, disconnectDB } from "../config/db.config.js";
import User from "../models/userShema.js";

const users = [
  { name: "Emma Hansen", age: 27, email: "emma.hansen@example.com" },
  { name: "Lars Johansen", age: 34, email: "lars.johansen@example.com" },
  { name: "Sofia Andersen", age: 22, email: "sofia.andersen@example.com" },
  { name: "Oliver Berg", age: 41, email: "oliver.berg@example.com" },
  { name: "Nora Eriksen", age: 29, email: "nora.eriksen@example.com" },
  { name: "Magnus Larsen", age: 36, email: "magnus.larsen@example.com" },
  { name: "Ingrid Pedersen", age: 24, email: "ingrid.pedersen@example.com" },
  { name: "Henrik Nilsen", age: 52, email: "henrik.nilsen@example.com" },
  { name: "Astrid Olsen", age: 31, email: "astrid.olsen@example.com" },
  { name: "Erik Thomassen", age: 45, email: "erik.thomassen@example.com" },
  { name: "Maja Kristiansen", age: 20, email: "maja.kristiansen@example.com" },
  { name: "Jonas Bakke", age: 38, email: "jonas.bakke@example.com" },
  { name: "Thea Solberg", age: 26, email: "thea.solberg@example.com" },
  { name: "Oscar Dahl", age: 33, email: "oscar.dahl@example.com" },
  { name: "Ella Moen", age: 47, email: "ella.moen@example.com" },
  { name: "Sander Haugen", age: 23, email: "sander.haugen@example.com" },
  { name: "Frida Lund", age: 30, email: "frida.lund@example.com" },
  { name: "Kasper Strand", age: 55, email: "kasper.strand@example.com" },
  { name: "Amalie Vik", age: 28, email: "amalie.vik@example.com" },
  { name: "Tobias Aas", age: 39, email: "tobias.aas@example.com" },
];

async function seed() {
  try {
    await connectDB();
    console.log("Connected to database");

    await User.deleteMany({});
    console.log("Cleared existing users");

    const created = await User.insertMany(users);
    console.log(`Seeded ${created.length} users`);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  } finally {
    await disconnectDB();
    console.log("Disconnected from database");
  }
}

seed();
