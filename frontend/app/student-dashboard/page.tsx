"use client";
import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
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
import { Button } from "@/components/ui/button";
import api from "@/lib/axios";

type TokenPayload = {
  id: string;
  email: string;
  role: string;
  studentId: string;
};

type Bill = {
  id: number;
  amount: number;
  status: string;
  studentId: number;
};

export default function StudentDashboard() {
  return <StudentDashboardContent />;
}

function StudentDashboardContent() {
  const [bills, setBills] = useState<Bill[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchBills();
  }, []);

  const fetchBills = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Token not found");

      // decode token untuk ambil studentId
      const decoded = jwtDecode<TokenPayload>(token);
      const studentId = decoded.studentId;

      const res = await api.get("/bills/" + studentId, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setBills(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handlePay = async (billId: number) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Token not found");

      // 1. Buat transaksi Midtrans
      const res = await api.post(
        "/payments",
        { billId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const { token: snapToken, order_id } = res.data;

      // 2. Panggil Midtrans Snap
      window.snap.pay(snapToken, {
        onSuccess: async () => {
          try {
            // 3. Update status bill di backend agar "Lunas"
            const bill = bills.find((b) => b.id === billId);
            await api.post(
              "/payments/notification",
              {
                order_id,
                transaction_status: "settlement",
                gross_amount: bill?.amount || 0,
              },
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            );

            // 4. Refresh data bills
            fetchBills();
          } catch (err) {
            console.error(err);
            alert("Gagal update status bill di database");
          }
        },
        onError: () => alert("Pembayaran gagal"),
      });
    } catch (err) {
      console.error(err);
      alert("Gagal memproses pembayaran");
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Student Dashboard</h1>
      <Card>
        <CardHeader>
          <CardTitle>School Payment Data</CardTitle>
          <CardDescription>
            View and manage your school payments
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bills.map((bill) => (
                <TableRow key={bill.id}>
                  <TableCell>Rp {bill.amount.toLocaleString()}</TableCell>
                  <TableCell>{bill.status}</TableCell>
                  <TableCell>
                    {bill.status !== "Lunas" && (
                      <Button onClick={() => handlePay(bill.id)}>Pay</Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
