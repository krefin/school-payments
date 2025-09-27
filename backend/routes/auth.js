import express from "express";
import prisma from "../prismaClient.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "secretkey";

router.post("/register", async (req, res) => {
  const { email, password, role, studentId } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  try {
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        role,
        studentId: role === "student" ? studentId : null,
      },
    });
    res.json({
      message: "User created",
      user: { id: user.id, email: user.email, role: user.role },
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) return res.status(404).json({ error: "User not found" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ error: "Invalid password" });

  const token = jwt.sign(
    { id: user.id, role: user.role, studentId: user.studentId },
    JWT_SECRET,
    { expiresIn: "1d" }
  );
  res.json({ token, role: user.role });
});

export default router;
