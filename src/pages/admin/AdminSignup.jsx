import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function AdminSignup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const admins = JSON.parse(localStorage.getItem("admins")) || [];
    if (admins.find((a) => a.email === form.email)) {
      alert("Admin already exists!");
      return;
    }
    admins.push(form);
    localStorage.setItem("admins", JSON.stringify(admins));
    alert("Signup successful!");
    navigate("/admin/login");
  };

  return (
    <div className="flex justify-center items-center h-[80vh]">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md p-6 rounded-lg w-80"
      >
        <h2 className="text-xl font-bold mb-4 text-center">Admin Signup</h2>
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border p-2 w-full mb-3 rounded"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="border p-2 w-full mb-3 rounded"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="border p-2 w-full mb-4 rounded"
          required
        />
        <button
          type="submit"
          className="bg-green-600 text-white w-full py-2 rounded hover:bg-green-700"
        >
          Sign Up
        </button>
        <p className="text-sm text-center mt-2">
          Already have an account?{" "}
          <Link to="/admin/login" className="text-green-600 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
