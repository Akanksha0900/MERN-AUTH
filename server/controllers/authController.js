import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import userModel from "../models/userModel";

export const register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.json({ success: false, message: "Missing Details" });
  }
  try {
    const existingUser = await userModel.findOne({ email });
    //his line queries your MongoDB database using Mongoose.userModel.findOne({ email }) looks inside the users collection for a document where the email field matches the one the user entered.
    const hashedPassword = await bcrypt.hash(password, 10);
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
