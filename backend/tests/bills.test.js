import request from "supertest";
import app from "../app.js";
import prisma from "../prismaClient.js";

let studentId;

beforeAll(async () => {
  const student = await prisma.student.create({
    data: { nis: "67890", name: "Ani", class: "XI IPS", parent: "Bu Sari" },
  });
  studentId = student.id;
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe("Bills API", () => {
  it("should create a bill for a student", async () => {
    const res = await request(app)
      .post("/api/bills")
      .send({ studentId, amount: 200000, month: 8, year: 2025 });

    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("id");
    expect(res.body.status).toBe("Belum Bayar");
  });

  it("should fetch bills of a student", async () => {
    const res = await request(app).get(`/api/bills/${studentId}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body.length).toBeGreaterThan(0);
  });
});
