import { useState } from "react";

interface User {
  name: string;
  email: string;
  address?: {
    city: string;
  };
}

export default function Login() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = async (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    setStatus("loading");
    setError("");
    setUser(null);

    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      if (!res.ok) throw new Error("Failed to fetch users");
      const users = await res.json();

      const found = users.find(
        (u: { email: string; }) => u.email.toLowerCase() === email.trim().toLowerCase()
      );

      if (!found) {
        setStatus("error");
        setError("No user found with this email (fake login).");
        return;
      }

      setUser(found);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow p-6">
        <h1 className="text-2xl font-semibold text-slate-900">Login</h1>
        <p className="text-sm text-slate-600 mt-1">
          Enter an email from JSONPlaceholder users to “log in”.
        </p>

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              type="email"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="e.g. Sincere@april.biz"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full rounded-lg bg-indigo-600 text-white py-2.5 font-medium hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {status === "loading" ? "Logging in..." : "Login"}
          </button>
        </form>

        {status === "error" && (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {status === "success" && user && (
          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <h2 className="text-lg font-semibold text-slate-900">
              Welcome, {user.name}
            </h2>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-600">Email</dt>
                <dd className="font-medium text-slate-900">{user.email}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-600">City</dt>
                <dd className="font-medium text-slate-900">
                  {user.address?.city}
                </dd>
              </div>
            </dl>
          </div>
        )}
      </div>
    </div>
  );
}