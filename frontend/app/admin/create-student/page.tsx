"use client";
import { useState } from "react";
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

export default function AdminCreateStudent() {
  const [name, setName] = useState<string>("");
  const [className, setClassName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/students", { name, class: className, email });
      alert("Student created successfully");
      setName("");
      setClassName("");
      setEmail("");
    } catch (err) {
      console.error(err);
      alert("Error creating student");
    }
    setLoading(false);
  };

  return (
    <Card className="mx-5 mt-5">
      <CardHeader>
        <CardTitle>Create Student</CardTitle>
        <CardDescription>Add a new student to the system</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleCreate} className="space-y-4">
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
            <Label htmlFor="class">Class</Label>
            <Input
              id="class"
              value={className}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setClassName(e.target.value)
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
          <Button type="submit" disabled={loading}>
            {loading ? "Creating..." : "Create Student"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
