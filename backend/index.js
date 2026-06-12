import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
// import { v2 as cloudinary } from "cloudinary";

import courseRoute from "./routes/course.route.js";

const app = express();
dotenv.config();

//middleware
app.use(express.json());

const port = process.env.PORT || 3000;
const DB_URI = process.env.MONGO_URI;

try {
  await mongoose.connect(DB_URI);
  console.log("Connected to MongoDB");
} catch (error) {
  console.log(error);
}


// defining routes
app.use("/api/v1/course", courseRoute);


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});