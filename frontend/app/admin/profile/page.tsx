"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import api from "@/lib/axios";
import { jwtDecode } from "jwt-decode";

type TokenPayload = {
  id: string; // pastikan sesuai dengan payload dari backend
  email: string;
  role: string;
};

type Admin = { id: number; name: string; email: string };

export default function AdminProfile() {
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [updating, setUpdating] = useState<boolean>(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Token not found");

      // decode token untuk ambil userId
      const decoded = jwtDecode<TokenPayload>(token);
      const userId = decoded.id; // backend biasanya pakai "id" atau "sub"

      const res = await api.get("/users/" + userId, {
        headers: {
          Authorization: `Bearer ${token}`, // kirim token juga ke server
        },
      });

      setAdmin(res.data);
      setName(res.data.name);
      setEmail(res.data.email);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setUpdating(true);
    try {
      await api.put("/admin/profile", { name, email });
      alert("Profile updated successfully");
    } catch (err) {
      console.error(err);
      alert("Error updating profile");
    }
    setUpdating(false);
  };

  if (loading) return <div>Loading...</div>;

  return (
    <Card className="mx-5 mt-5">
      <CardHeader>
        <CardTitle>Admin Profile</CardTitle>
        <CardDescription>Update your profile information</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleUpdate} className="space-y-4">
          <div>
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setName(e.target.value)
              }
              required
            />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setEmail(e.target.value)
              }
              required
            />
          </div>
          <Button type="submit" disabled={updating}>
            {updating ? "Updating..." : "Update Profile"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
