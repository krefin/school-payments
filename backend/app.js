import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import studentsRouter from "./routes/students.js";
import billsRouter from "./routes/bills.js";
import paymentsRouter from "./routes/payments.js";
import authRouter from "./routes/auth.js";
import userRouter from "./routes/user.js";

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);
app.use("/api/students", studentsRouter);
app.use("/api/bills", billsRouter);
app.use("/api/payments", paymentsRouter);

app.listen(4000, () => console.log("Backend running at http://localhost:4000"));
export default app;
