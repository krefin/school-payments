"use client";
import { useEffect, useState } from "react";
import api from "@/lib/axios";

type Student = { id: number; name: string; class: string };

export default function HomePage() {
  const [students, setStudents] = useState<Student[]>([]);

  useEffect(() => {
    api
      .get<Student[]>("/students")
      .then((res) => setStudents(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Daftar Siswa</h1>
      <ul className="space-y-2">
        {students.map((s) => (
          <li key={s.id} className="p-3 border rounded">
            {s.name} - {s.class}
          </li>
        ))}
      </ul>
    </main>
  );
}
