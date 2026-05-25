"use client";

import { useState } from "react";

export type SearchValues = {
  query: string;
  minRating: number;
  minReviews: number;
};

export default function SearchForm({
  onSearch,
  loading,
}: {
  onSearch: (v: SearchValues) => void;
  loading: boolean;
}) {
  const [query, setQuery] = useState("");
  const [minRating, setMinRating] = useState(4.0);
  const [minReviews, setMinReviews] = useState(10);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!query.trim()) return;
        onSearch({ query: query.trim(), minRating, minReviews });
      }}
      className="rounded-xl border bg-white p-6 shadow-sm"
    >
      <label className="block text-sm font-medium text-gray-700">
        ค้นหา (เช่น "คาเฟ่ ทองหล่อ", "คลินิกทันตกรรม เชียงใหม่")
      </label>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="พิมพ์ keyword + พื้นที่..."
        className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
        required
      />

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Rating ขั้นต่ำ: <span className="font-bold">{minRating.toFixed(1)}</span>
          </label>
          <input
            type="range"
            min={3.0}
            max={5.0}
            step={0.1}
            value={minRating}
            onChange={(e) => setMinRating(parseFloat(e.target.value))}
            className="mt-2 w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            จำนวนรีวิวขั้นต่ำ: <span className="font-bold">{minReviews}</span>
          </label>
          <input
            type="range"
            min={0}
            max={500}
            step={10}
            value={minReviews}
            onChange={(e) => setMinReviews(parseInt(e.target.value, 10))}
            className="mt-2 w-full"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-5 w-full rounded-lg bg-indigo-600 px-4 py-2.5 font-medium text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "กำลังค้นหา..." : "ค้นหา Lead"}
      </button>

      <p className="mt-3 text-xs text-gray-500">
        ระบบจะกรองเฉพาะร้านที่ <b>ไม่มีเว็บไซต์</b> และ <b>มีเบอร์โทรติดต่อ</b> เท่านั้น
      </p>
    </form>
  );
}
