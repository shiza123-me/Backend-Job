 import User from '../Model/userShema.js'
import dotenv from 'dotenv'
import bcrypt from 'bcrypt';
import { generateToken, verifyToken } from '../Helper/jwt.js';
dotenv.config()
const SECRET_KEY = process.env.SECRET_KEY

export const createUser = async (req, res) => {
    try {
        let {username,passward,email,program} = req.body
        const hashpassword = await bcrypt.hash(passward , 10)
        passward = hashpassword
        const data = await new User({username,passward,email,program}).save()
        res.json(' User is created')
       console.log(data)
    }
    catch (error) {
        console.log(error)
    }
}

export const loginUser = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.json({ message: "Email is required" });
    }
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.json({ message: "User not found. Please register first." });
    }
    // Generate token
    const token = await generateToken(existingUser._id);
    // Verify token (optional - mostly done later when verifying)
    const userData = await verifyToken(token);
    res.json({
      message: "Login successful",
      token,
      userData
    });
  } catch (error) {
    console.error("Error in loginUser:", error);
    res.status(500).json({ message: "Server error" });
  }
};


export const getUser = async (req, res) => {
    try {
        const data = await User.find()
        res.json({ data })
    } catch (error) {
        res.json(error)
    }
}