import request from "supertest";
import app from "../app.js";
import prisma from "../prismaClient.js";

beforeAll(async () => {
  // Clean up users before tests
  await prisma.user.deleteMany();
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe("Auth API", () => {
  const userData = {
    email: "testuser@example.com",
    password: "password123",
    role: "student",
    studentId: null,
  };

  it("should register a new user", async () => {
    const res = await request(app).post("/api/auth/register").send(userData);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("message", "User created");
    expect(res.body.user).toHaveProperty("id");
    expect(res.body.user).toHaveProperty("email", userData.email);
    expect(res.body.user).toHaveProperty("role", userData.role);
  });

  it("should not register a user with duplicate email", async () => {
    const res = await request(app).post("/api/auth/register").send(userData);
    expect(res.statusCode).toEqual(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should login with correct credentials", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: userData.email,
      password: userData.password,
    });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("token");
    expect(res.body).toHaveProperty("role", userData.role);
  });

  it("should not login with wrong password", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: userData.email,
      password: "wrongpassword",
    });
    expect(res.statusCode).toEqual(401);
    expect(res.body).toHaveProperty("error", "Invalid password");
  });

  it("should not login with non-existent user", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: "nonexistent@example.com",
      password: "password123",
    });
    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty("error", "User not found");
  });
});
