import request from "supertest";
import app from "../app.js";
import prisma from "../prismaClient.js";

describe("Payments API", () => {
  beforeAll(async () => {
    // Bersihkan tabel biar tidak bentrok unique key
    await prisma.payment.deleteMany();
    await prisma.bill.deleteMany();
    await prisma.student.deleteMany();

    // Tambahkan data dummy student & bill
    await prisma.student.create({
      data: {
        id: 1,
        nis: "12345",
        name: "Budi",
        class: "10A",
        parent: "Asep",
      },
    });

    await prisma.bill.create({
      data: {
        id: 1,
        studentId: 1,
        amount: 500000,
        status: "Belum Lunas",
        month: 1,
        year: 2025,
      },
    });
  });

  afterAll(async () => {
    // Tutup koneksi prisma setelah semua test selesai
    await prisma.$disconnect();
  });

  it("should create a midtrans transaction", async () => {
    const res = await request(app)
      .post("/api/payments") // id bill
      .send({ billId: 1 });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("token"); // dari midtrans
    expect(res.body).toHaveProperty("redirect_url");
  });

  it("should update bill and create payment on notification", async () => {
    // Simulasi notifikasi sukses
    const notification = {
      order_id: "bill-1-123456",
      transaction_status: "settlement",
      gross_amount: "500000",
    };

    const res = await request(app)
      .post("/api/payments/notification")
      .send(notification);

    expect(res.statusCode).toBe(200);

    // Cek apakah bill sudah update jadi Lunas
    const bill = await prisma.bill.findUnique({ where: { id: 1 } });
    expect(bill.status).toBe("Lunas");

    // Cek apakah payment tercatat
    const payment = await prisma.payment.findFirst({ where: { billId: 1 } });
    expect(payment).not.toBeNull();
    expect(payment.amount).toBe(500000);
  });
});
