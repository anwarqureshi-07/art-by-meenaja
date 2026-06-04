"use client";

import { useState } from "react";
import { Download, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Subscriber {
  id: string;
  name: string | null;
  email: string;
  created_at: string;
}

export default function SubscribersTable({ initialSubscribers }: { initialSubscribers: Subscriber[] }) {
  const [search, setSearch] = useState("");

  const filtered = initialSubscribers.filter(sub => {
    const searchLower = search.toLowerCase();
    const nameMatch = sub.name?.toLowerCase().includes(searchLower) || false;
    const emailMatch = sub.email.toLowerCase().includes(searchLower);
    return nameMatch || emailMatch;
  });

  const handleExportCSV = () => {
    const headers = ["Name", "Email", "Joined Date"];
    const rows = filtered.map(sub => [
      sub.name || "Anonymous",
      sub.email,
      new Date(sub.created_at).toLocaleDateString()
    ]);

    const csvContent = [
      headers,
      ...rows
    ].map(e => e.map(val => `"${val.replace(/"/g, '""')}"`).join(",")).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `subscribers_export_${new Date().toISOString().split("T")[0]}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full flex flex-col gap-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
        <div>
          <h1 className="text-3xl font-serif text-white tracking-wide">Mailing List Subscribers</h1>
          <p className="text-gray-400 text-sm mt-1">Manage users who have joined your private circle.</p>
        </div>

        <Button
          onClick={handleExportCSV}
          disabled={filtered.length === 0}
          variant="primary"
          className="flex items-center gap-2 w-fit"
        >
          <Download className="w-4 h-4" /> Export CSV
        </Button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3 bg-[#11141A] border border-white/5 rounded-lg px-4 py-1.5 max-w-md w-full">
        <Search className="w-4 h-4 text-gray-500" />
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-transparent border-none outline-none py-2 text-sm text-white placeholder:text-gray-500"
        />
      </div>

      {/* Table Container */}
      <div className="bg-white/5 border border-white/10 rounded-lg overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-white/5 border-b border-white/10">
            <tr>
              <th className="px-6 py-4 font-medium text-gray-400">Date Joined</th>
              <th className="px-6 py-4 font-medium text-gray-400">Name</th>
              <th className="px-6 py-4 font-medium text-gray-400">Email Address</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {filtered.map((sub) => (
              <tr key={sub.id} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4 text-gray-400">
                  {new Date(sub.created_at).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 font-medium text-white">
                  {sub.name || <span className="text-gray-600 italic">Anonymous</span>}
                </td>
                <td className="px-6 py-4 text-gray-300">
                  {sub.email}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={3} className="px-6 py-12 text-center text-gray-500">
                  No subscribers found matching your query.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
