"use client";

import { useState } from "react";
import { verifyAdmin } from "@/lib/actions";

export function AdminLogin({ onSuccess }: { onSuccess: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const valid = await verifyAdmin(password);
    if (valid) {
      sessionStorage.setItem("menu-suite-admin", "1");
      onSuccess();
    } else {
      setError("Invalid password.");
    }
    setLoading(false);
  }

  return (
    <div className="mx-auto max-w-sm">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="password" className="label-caps text-ink-muted block mb-2">
            Admin Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="admin-input"
            placeholder="Enter password"
            autoComplete="current-password"
          />
        </div>
        {error && <p className="text-sm text-red-700">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="admin-btn admin-btn-primary w-full disabled:opacity-50"
        >
          {loading ? "Verifying…" : "Enter Admin"}
        </button>
      </form>
      <p className="mt-6 text-xs text-ink-muted/50 text-center">
        Default password: <code className="text-gold">willow</code> — set{" "}
        <code className="text-gold">ADMIN_PASSWORD</code> in production.
      </p>
    </div>
  );
}
