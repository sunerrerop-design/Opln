"use client";

import { useEffect, useState } from "react";
import StatusBadge, { STATUS_OPTIONS } from "@/components/StatusBadge";
import type { LeadStatus, SavedLead } from "@/lib/supabase";

export default function LeadsPage() {
  const [leads, setLeads] = useState<SavedLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [unconfigured, setUnconfigured] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/leads");
      const json = await res.json();
      if (json.unconfigured) setUnconfigured(true);
      setLeads(json.leads ?? []);
      setError(json.error ?? null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function updateStatus(id: string, status: LeadStatus) {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    await fetch("/api/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
  }

  if (unconfigured) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-800">
        <b>Supabase ยังไม่ได้ตั้งค่า</b> — เพิ่ม{" "}
        <code className="rounded bg-amber-100 px-1">NEXT_PUBLIC_SUPABASE_URL</code> และ{" "}
        <code className="rounded bg-amber-100 px-1">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>{" "}
        ในไฟล์ <code>.env.local</code> แล้วรัน schema จาก{" "}
        <code>supabase/schema.sql</code>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Leads ที่บันทึก</h1>
          <p className="mt-1 text-gray-600">ติดตามสถานะการ outreach ของแต่ละ lead</p>
        </div>
        <div className="text-sm text-gray-600">
          ทั้งหมด: <b>{leads.length}</b>
        </div>
      </div>

      {loading && <div className="text-sm text-gray-500">กำลังโหลด...</div>}
      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {error}
        </div>
      )}

      {!loading && leads.length === 0 && !error && (
        <div className="rounded-xl border bg-white p-8 text-center text-sm text-gray-500">
          ยังไม่มี lead ที่บันทึก — ไปหน้าค้นหาแล้วบันทึกก่อน
        </div>
      )}

      {leads.length > 0 && (
        <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-600">
              <tr>
                <th className="px-4 py-3 text-left">ร้าน</th>
                <th className="px-4 py-3 text-left">Rating</th>
                <th className="px-4 py-3 text-left">เบอร์</th>
                <th className="px-4 py-3 text-left">Maps</th>
                <th className="px-4 py-3 text-left">สถานะ</th>
                <th className="px-4 py-3 text-left">เปลี่ยน</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {leads.map((l) => (
                <tr key={l.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="font-medium text-gray-900">{l.name}</div>
                    <div className="text-xs text-gray-500">{l.address}</div>
                  </td>
                  <td className="px-4 py-3">
                    {l.rating?.toFixed(1) ?? "-"} ⭐ ({l.review_count ?? 0})
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">{l.phone ?? "-"}</td>
                  <td className="px-4 py-3">
                    <a
                      href={l.maps_uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 hover:underline"
                    >
                      ดู
                    </a>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={l.status} />
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={l.status}
                      onChange={(e) =>
                        updateStatus(l.id!, e.target.value as LeadStatus)
                      }
                      className="rounded border border-gray-300 px-2 py-1 text-xs"
                    >
                      {STATUS_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
