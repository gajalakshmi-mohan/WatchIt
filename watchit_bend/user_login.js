import express from "express";
import connectDB from "./db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = express.Router();
const db = connectDB();

router.post("/", async (req, res) => {
  const { email, password } = req.body;
  const userData = await db.query("select * from users where email = $1", [
    email,
  ]);
  console.log(userData);
  if (!userData.rowCount) {
    return res.status(400).json({
      message: "User not registered",
    });
  }
  const isPasswordValid = await bcrypt.compare(
    password,
    userData.rows[0].password
  );
  if (isPasswordValid) {
    const token = jwt.sign(
      {
        id: userData.rows[0].id,
        phn_no: userData.rows[0].phn_no,
      },
      "1234"
    );
    res.status(200).json({
      message: token,
      id: userData.rows[0].id,
    });
  }
  if (!isPasswordValid) {
    return res.status(400).json({
      message: "Invalid Password",
    });
  }
});

export default router;
