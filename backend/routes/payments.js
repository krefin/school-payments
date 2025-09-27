import express from "express";
import midtransClient from "midtrans-client";
import prisma from "../prismaClient.js";

const router = express.Router();

// Factory function biar gampang di-mock di testing
function getSnapClient() {
  return new midtransClient.Snap({
    isProduction: false,
    serverKey: process.env.MIDTRANS_SERVER_KEY || "dummy",
  });
}

// Buat transaksi Midtrans
router.post("/", async (req, res) => {
  const { billId } = req.body;

  try {
    const bill = await prisma.bill.findUnique({
      where: { id: billId },
      include: { student: true },
    });

    if (!bill) return res.status(404).json({ error: "Bill not found" });

    const parameter = {
      transaction_details: {
        order_id: `bill-${bill.id}-${Date.now()}`,
        gross_amount: bill.amount,
      },
      customer_details: {
        first_name: bill.student.name,
        email: "test@example.com", // bisa diganti real email orang tua
      },
    };

    const snap = getSnapClient();
    const transaction = await snap.createTransaction(parameter);

    res.status(200).json({
      token: transaction.token,
      redirect_url: transaction.redirect_url,
      order_id: parameter.transaction_details.order_id,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Webhook Midtrans untuk update status pembayaran
router.post("/notification", async (req, res) => {
  try {
    const { order_id, transaction_status, gross_amount } = req.body;

    const billId = parseInt(order_id.split("-")[1]);
    console.log(billId);

    if (["capture", "settlement"].includes(transaction_status)) {
      await prisma.bill.update({
        where: { id: billId },
        data: { status: "Lunas" },
      });

      await prisma.payment.create({
        data: {
          billId,
          amount: parseFloat(gross_amount),
          method: "Midtrans",
        },
      });
    }

    res.status(200).json({ message: "OK" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
