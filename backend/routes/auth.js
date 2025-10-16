
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const UserModel = require("../models/UserModel");   

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "supersecret";

// ---------------- Signup ----------------
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    
    const existing = await UserModel.findOne({ email });
    if (existing) {
      return res.status(400).json({ msg: "Email already registered" });
    }

    
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    
    const user = new UserModel({ name, email, password: hash });
    await user.save();
    console.log(" New user created:", user);

    
    const token = jwt.sign(
      { id: user._id, role: user.role },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    
    return res.json({
      success: true,   
      token,
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email,   
        role: user.role 
      }
    });
  } catch (err) {
    console.error("Signup error:", err);
    return res.status(500).json({ msg: "Server error" });
  }
});

// ---------------- Login ----------------
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    
    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    
    const token = jwt.sign(
      { id: user._id, role: user.role },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    
    return res.json({
      success: true,   
      token,
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email,   
        role: user.role 
      }
    });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
