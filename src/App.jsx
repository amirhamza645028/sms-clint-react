// src/App.jsx
import { useEffect, useState } from "react";
import React from "react";
import "./App.css";
import Navber from "./Navber";
import { Toaster, toast } from "react-hot-toast";

function App() {
  const API_URL = "http://127.0.0.1:8000"; // FastAPI URL
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", age: "" });
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Load all students
  async function loadStudents() {
    try {
      const res = await fetch(`${API_URL}/students`);
      const data = await res.json();
      setStudents(data.data || []);
    } catch (error) {
      toast.error("Error loading students");
      console.error("Error loading students:", error);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  // Add new student
  async function addStudent(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/students`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, age: Number(form.age) }),
      });
      const data = await res.json();
      toast.success(data.message || "Student created successfully");
      setForm({ name: "", email: "", age: "" });
      await loadStudents();
    } catch (error) {
      toast.error("Failed to create student");
      console.error("Error adding student:", error);
    } finally {
      setLoading(false);
    }
  }

  // Update student
  async function updateStudent(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/students/${editingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, age: Number(form.age) }),
      });
      const data = await res.json();
      toast.success(data.message || "Student updated successfully");
      setEditingId(null);
      setForm({ name: "", email: "", age: "" });
      await loadStudents();
    } catch (error) {
      toast.error("Failed to update student");
      console.error("Error updating student:", error);
    } finally {
      setLoading(false);
    }
  }

  // Delete student
  async function deleteStudent(id) {
    try {
      const res = await fetch(`${API_URL}/students/${id}`, { method: "DELETE" });
      const data = await res.json();
      toast.success(data.message || "Student deleted successfully");
      await loadStudents();
    } catch (error) {
      toast.error("Failed to delete student");
      console.error("Error deleting student:", error);
    }
  }

  // Start editing
  function startEditing(student) {
    setEditingId(student.id);
    setForm({ name: student.name, email: student.email, age: student.age });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-[#10aaaa] to-[#a4f8ea] text-white">
      <p>Lorem ipsum dolor sit amet, conse ctetur adipisicing elit. Quas delectus dicta voluptatem nulla pariatur pers piciatis maxime dolorem corrupti quae possimus ratione cumque distin ctio man!</p>
      <Toaster position="top-right" />
      <Navber />

      <div className="container mx-auto px-4 py-8 flex flex-col items-center">
        <h1 className="text-4xl font-bold text-center mb-8">🎓 Student Management</h1>

        {/* Form */}
        <div className="w-full max-w-2xl mb-10">
          <form
            onSubmit={editingId ? updateStudent : addStudent}
            className="bg-gray-900 p-6 rounded-2xl shadow-lg w-full"
          >
            <h2 className="text-2xl font-semibold mb-5">
              {editingId ? "Update Student" : "Add Student"}
            </h2>

            <input
              type="text"
              placeholder="Name"
              className="w-full mb-4 px-4 py-2 rounded-lg bg-gray-800 text-white placeholder-gray-400 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />

            <input
              type="email"
              placeholder="Email"
              className="w-full mb-4 px-4 py-2 rounded-lg bg-gray-800 text-white placeholder-gray-400 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />

            <input
              type="number"
              placeholder="Age"
              className="w-full mb-4 px-4 py-2 rounded-lg bg-gray-800 text-white placeholder-gray-400 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
              required
            />

            <button
              className="w-full py-2 mb-2 rounded-lg border border-green-400 bg-transparent text-green-400 hover:bg-green-500 hover:text-black transition-all duration-300"
              disabled={loading}
            >
              {loading ? "Saving..." : editingId ? "Update" : "Add Student"}
            </button>

            {editingId && (
              <button
                type="button"
                className="w-full py-2 text-red-700 rounded-lg bg-gray-700 hover:bg-gray-600 transition-all duration-300"
                onClick={() => {
                  setEditingId(null);
                  setForm({ name: "", email: "", age: "" });
                }}
              >
                Cancel Edit
              </button>
            )}
          </form>
        </div>

        {/* Students List */}
        <div className="w-full max-w-2xl">
          <h2 className="text-2xl font-semibold mb-5">All Students</h2>

          <div className="bg-gray-900 p-4 rounded-xl shadow-md w-full">
            {students.length === 0 && (
              <p className="text-center text-gray-400">No students found.</p>
            )}

            {students.map((s) => (
              <div
                key={s.id}
                className="flex justify-between items-center p-3 border-b border-gray-700 last:border-b-0"
              >
                <div>
                  <p className="font-bold text-white">{s.name}</p>
                  <p className="text-sm text-gray-400">{s.email}</p>
                  <p className="text-sm text-gray-400">Age: {s.age}</p>
                </div>

                <div className="flex gap-2">
                  <button
                    className="px-3 py-1 rounded-lg border border-green-400 text-green-400 hover:bg-green-500 hover:text-black transition-all duration-300"
                    onClick={() => startEditing(s)}
                  >
                    Edit
                  </button>
                  <button
                    className="px-3 py-1 rounded-lg border border-red-400 text-red-400 hover:bg-red-500 hover:text-black transition-all duration-300"
                    onClick={() => deleteStudent(s.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
