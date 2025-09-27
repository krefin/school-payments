import express from "express";
import prisma from "../prismaClient.js";

const router = express.Router();

// get all students
router.get("/", async (req, res) => {
  try {
    const students = await prisma.student.findMany();
    res.status(200).json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// add student
router.post("/", async (req, res) => {
  const { nis, name, class: kelas, parent } = req.body;
  try {
    const student = await prisma.student.create({
      data: { nis, name, class: kelas, parent },
    });

    res.status(200).json({
      message: "Student created",
      student, // biar di test bisa akses res.body.student.id
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
