"use client";

import { useState } from "react";
import SearchForm, { SearchValues } from "@/components/SearchForm";
import ResultsTable from "@/components/ResultsTable";
import type { Lead } from "@/lib/places";

export default function HomePage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);

  async function handleSearch(v: SearchValues) {
    setLoading(true);
    setError(null);
    setSearched(true);
    try {
      const res = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(v),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Search failed");
      setLeads(json.leads as Lead[]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error");
      setLeads([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">หาลูกค้า SME</h1>
        <p className="mt-1 text-gray-600">
          สแกนหาธุรกิจที่ขายดี (rating สูง + รีวิวเยอะ) แต่ <b>ยังไม่มีเว็บไซต์</b>{" "}
          และมีช่องทางติดต่อ
        </p>
      </div>

      <SearchForm onSearch={handleSearch} loading={loading} />

      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {error}
        </div>
      )}

      {searched && !loading && (
        <div>
          <div className="mb-2 text-sm text-gray-600">
            พบ <b>{leads.length}</b> lead ที่เข้าเกณฑ์
          </div>
          <ResultsTable leads={leads} />
        </div>
      )}
    </div>
  );
}
