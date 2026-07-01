const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
require("dotenv").config();

const User = require("../models/User");
const Product = require("../models/Product");
const Feature = require("../models/Feature");
const Address = require("../models/Address");
const Cart = require("../models/Cart");
const Order = require("../models/Order");
const ProductReview = require("../models/Review");

const seedPath = path.join(__dirname, "..", "mock-data", "seed-data.json");
const seedData = JSON.parse(fs.readFileSync(seedPath, "utf8"));

async function upsertMany(Model, docs) {
  if (!docs.length) return;

  await Model.bulkWrite(
    docs.map((doc) => ({
      updateOne: {
        filter: { _id: doc._id },
        update: { $set: doc },
        upsert: true,
      },
    }))
  );
}

async function seed() {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing. Add it to server/.env first.");
  }

  await mongoose.connect(process.env.MONGO_URI);

  const users = await Promise.all(
    seedData.users.map(async (user) => ({
      ...user,
      email: user.email.trim().toLowerCase(),
      password: await bcrypt.hash(user.password, 12),
    }))
  );

  await upsertMany(User, users);
  await upsertMany(Product, seedData.products);
  await upsertMany(Feature, seedData.features);
  await upsertMany(Address, seedData.addresses);
  await upsertMany(Cart, seedData.carts);
  await upsertMany(Order, seedData.orders);
  await upsertMany(ProductReview, seedData.reviews);

  await mongoose.disconnect();
  console.log("Seed data added successfully.");
  console.log("Demo login: user@example.com / User@123");
  console.log("Admin login: admin@example.com / Admin@123");
}

seed().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});
