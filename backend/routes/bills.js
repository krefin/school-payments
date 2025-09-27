import express from "express";
import prisma from "../prismaClient.js";

const router = express.Router();

// get all bills
router.get("/", async (req, res) => {
  try {
    const bills = await prisma.bill.findMany({
      include: { student: true },
    });
    res.status(200).json(bills);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// get bills by studentId
router.get("/:studentId", async (req, res) => {
  const { studentId } = req.params;
  try {
    const bills = await prisma.bill.findMany({
      where: { studentId: Number(studentId) },
    });
    res.status(200).json(bills);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// create bill (sesuai test)
router.post("/", async (req, res) => {
  const { studentId, amount, month, year } = req.body;
  try {
    const bill = await prisma.bill.create({
      data: { studentId, amount, month, year },
    });

    res.status(200).json({
      id: bill.id,
      status: "Belum Bayar",
      ...bill,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// generate bills untuk semua siswa (opsional dipanggil manual/tiap bulan)
router.post("/generate", async (req, res) => {
  try {
    const students = await prisma.student.findMany();
    const now = new Date();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();

    const newBills = [];

    for (const student of students) {
      const exist = await prisma.bill.findFirst({
        where: { studentId: student.id, month, year },
      });

      if (!exist) {
        const bill = await prisma.bill.create({
          data: {
            studentId: student.id,
            month,
            year,
            amount: 200000,
          },
        });
        newBills.push(bill);
      }
    }

    res.status(200).json({ message: "Bills generated", bills: newBills });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
