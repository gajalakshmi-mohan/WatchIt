import express from "express";
import connectDB from "./db.js";
import bcrypt from "bcryptjs";

const router = express.Router();
const db = connectDB();

router.post("/", async (req, res) => {
  const { name, email, phone, password } = req.body;

  const isPhoneNumberExists = await db.query(
    "select * from users where phn_no = $1",
    [phone]
  );

  if (isPhoneNumberExists.rowCount) {
    return res.status(400).json({ error: "Phone number already exists" });
  }

  const query =
    "insert into users(name, email, phn_no, password) values($1, $2, $3, $4) returning *";

  const saltRound = 10;
  const hashedPassword = await bcrypt.hash(password, saltRound);

  const values = [name, email, phone, hashedPassword];
  const adduser = await db.query(query, values);

  res.status(201).json({
    message: "Registration successfull",
  });
});

export default router;
