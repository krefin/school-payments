"use client";
import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import api from "@/lib/axios";

type Bill = {
  id: number;
  amount: number;
  status: string;
  studentId: number;
  description: string;
};

export default function AdminDashboard() {
  const [bills, setBills] = useState<Bill[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchBills();
  }, []);

  const fetchBills = async () => {
    try {
      const res = await api.get<Bill[]>("/bills");
      setBills(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const chartData = [
    { name: "Paid", value: bills.filter((b) => b.status === "Lunas").length },
    { name: "Unpaid", value: bills.filter((b) => b.status !== "Lunas").length },
  ];

  if (loading) return <div>Loading...</div>;
  return (
    <div className="space-y-6 mx-5 mt-5">
      <Card>
        <CardHeader>
          <CardTitle>Payments Overview</CardTitle>
          <CardDescription>Chart of paid vs unpaid bills</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>All Payments</CardTitle>
          <CardDescription>Details of all bills</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Student ID</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bills.map((bill) => (
                <TableRow key={bill.id}>
                  <TableCell>{bill.id}</TableCell>
                  <TableCell>{bill.description}</TableCell>
                  <TableCell>Rp {bill.amount.toLocaleString()}</TableCell>
                  <TableCell>{bill.status}</TableCell>
                  <TableCell>{bill.studentId}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
