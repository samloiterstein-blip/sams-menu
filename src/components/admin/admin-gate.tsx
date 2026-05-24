"use client";

import { useEffect, useState } from "react";
import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { AdminLogin } from "@/components/admin/admin-login";
import type { Season } from "@/lib/types";

export function AdminGate({ seasons }: { seasons: Season[] }) {
  const [authed, setAuthed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setAuthed(sessionStorage.getItem("menu-suite-admin") === "1");
    setReady(true);
  }, []);

  if (!ready) {
    return (
      <div className="text-center py-12 text-ink-muted italic">Loading…</div>
    );
  }

  if (!authed) {
    return <AdminLogin onSuccess={() => setAuthed(true)} />;
  }

  return <AdminDashboard seasons={seasons} />;
}
