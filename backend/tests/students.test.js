import request from "supertest";
import app from "../app.js";
import prisma from "../prismaClient.js";

beforeAll(async () => {
  // Reset DB sebelum test
  await prisma.payment.deleteMany();
  await prisma.bill.deleteMany();
  await prisma.student.deleteMany();
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe("Students API", () => {
  it("should create a new student", async () => {
    const res = await request(app).post("/api/students").send({
      nis: "12345",
      name: "Budi",
      class: "XII IPA",
      parent: "Pak Andi",
    });

    expect(res.statusCode).toEqual(200);
    expect(res.body.student).toHaveProperty("id");
    expect(res.body.message).toBe("Student created");
  });

  it("should fetch all students", async () => {
    const res = await request(app).get("/api/students");
    expect(res.statusCode).toEqual(200);
    expect(res.body.length).toBeGreaterThan(0);
  });
});
