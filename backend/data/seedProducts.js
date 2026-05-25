import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Product from "../models/Product.js";
import User from "../models/User.js";
import products from "./products.js";

dotenv.config();
await connectDB();

const seedData = async () => {
  try {
    await Product.deleteMany();

    const adminEmail = "admin@example.com";
    const existingAdmin = await User.findOne({ email: adminEmail });

    if (!existingAdmin) {
      await User.create({
        name: "Admin User",
        email: adminEmail,
        password: "admin123",
        isAdmin: true
      });
    }

    await Product.insertMany(products);

    console.log("Seed data imported successfully");
    console.log("Admin login: admin@example.com / admin123");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();
