"use client";

import { useState } from "react";
import type { Lead } from "@/lib/places";

export default function ResultsTable({ leads }: { leads: Lead[] }) {
  if (leads.length === 0) {
    return (
      <div className="rounded-xl border bg-white p-8 text-center text-sm text-gray-500">
        ยังไม่มีผลลัพธ์ — ลองปรับ rating/รีวิวขั้นต่ำให้ต่ำลง หรือเปลี่ยน keyword
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
      <table className="min-w-full divide-y divide-gray-200 text-sm">
        <thead className="bg-gray-50 text-xs uppercase text-gray-600">
          <tr>
            <th className="px-4 py-3 text-left">ร้าน</th>
            <th className="px-4 py-3 text-left">Rating</th>
            <th className="px-4 py-3 text-left">รีวิว</th>
            <th className="px-4 py-3 text-left">เบอร์</th>
            <th className="px-4 py-3 text-left">Maps</th>
            <th className="px-4 py-3 text-left"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {leads.map((lead) => (
            <Row key={lead.placeId} lead={lead} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Row({ lead }: { lead: Lead }) {
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function save() {
    setSaving(true);
    setErr(null);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          place_id: lead.placeId,
          name: lead.name,
          address: lead.address,
          phone: lead.phone,
          rating: lead.rating,
          review_count: lead.reviewCount,
          maps_uri: lead.mapsUri,
          status: "new",
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Save failed");
      setSaved(true);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <tr className="hover:bg-gray-50">
      <td className="px-4 py-3">
        <div className="font-medium text-gray-900">{lead.name}</div>
        <div className="text-xs text-gray-500">{lead.address}</div>
      </td>
      <td className="px-4 py-3 font-medium">
        {lead.rating?.toFixed(1) ?? "-"} ⭐
      </td>
      <td className="px-4 py-3">{lead.reviewCount ?? 0}</td>
      <td className="px-4 py-3 font-mono text-xs">{lead.phone ?? "-"}</td>
      <td className="px-4 py-3">
        <a
          href={lead.mapsUri}
          target="_blank"
          rel="noopener noreferrer"
          className="text-indigo-600 hover:underline"
        >
          ดูแผนที่
        </a>
      </td>
      <td className="px-4 py-3 text-right">
        {saved ? (
          <span className="text-xs font-medium text-emerald-600">บันทึกแล้ว</span>
        ) : (
          <button
            onClick={save}
            disabled={saving}
            className="rounded-md bg-indigo-600 px-3 py-1 text-xs font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            {saving ? "..." : "บันทึก"}
          </button>
        )}
        {err && <div className="mt-1 text-xs text-rose-600">{err}</div>}
      </td>
    </tr>
  );
}
