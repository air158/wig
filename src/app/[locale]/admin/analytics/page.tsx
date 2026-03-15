"use client";

import { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface AnalyticsData {
  summary: Record<string, number>;
  daily: Array<{ date: string; event: string; count: number }>;
  topWigs: Array<{ wigId: number; count: number }>;
  locales: Array<{ locale: string; count: number }>;
}

export default function AdminAnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [days, setDays] = useState(30);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(`/api/admin/analytics?days=${days}`);
        if (res.ok) {
          setData(await res.json());
        }
      } catch {
        setData({
          summary: { page_view: 0, try_on: 0, purchase_click: 0 },
          daily: [],
          topWigs: [],
          locales: [],
        });
      }
    }
    fetchData();
  }, [days]);

  // Transform daily data for chart
  const chartData = data?.daily
    ? Object.values(
        data.daily.reduce(
          (acc, item) => {
            if (!acc[item.date]) {
              acc[item.date] = {
                date: item.date,
                page_view: 0,
                try_on: 0,
                purchase_click: 0,
              };
            }
            acc[item.date][item.event as keyof typeof acc[string]] = item.count;
            return acc;
          },
          {} as Record<
            string,
            {
              date: string;
              page_view: number;
              try_on: number;
              purchase_click: number;
              [key: string]: string | number;
            }
          >
        )
      )
    : [];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-heading font-bold text-slate">
          Analytics
        </h1>
        <select
          value={days}
          onChange={(e) => setDays(Number(e.target.value))}
          className="px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white"
        >
          <option value={7}>Last 7 days</option>
          <option value={30}>Last 30 days</option>
          <option value={90}>Last 90 days</option>
        </select>
      </div>

      {/* Trend Chart */}
      <div className="bg-white rounded-xl p-6 border border-gray-100 mb-6">
        <h2 className="text-lg font-semibold text-slate mb-4">
          Activity Trend
        </h2>
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="page_view"
                stroke="#8B9E8B"
                name="Page Views"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="try_on"
                stroke="#C9A84C"
                name="Try-Ons"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="purchase_click"
                stroke="#1B3A2D"
                name="Purchase Clicks"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-[400px] flex items-center justify-center text-gray-400">
            No data available for this period
          </div>
        )}
      </div>

      {/* Top Wigs & Locales */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-slate mb-4">
            Most Tried Wigs
          </h2>
          {data?.topWigs && data.topWigs.length > 0 ? (
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-2 text-xs font-semibold text-gray-500 uppercase">
                    Wig ID
                  </th>
                  <th className="text-right py-2 text-xs font-semibold text-gray-500 uppercase">
                    Try-Ons
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.topWigs.map((w) => (
                  <tr
                    key={w.wigId}
                    className="border-b border-gray-50"
                  >
                    <td className="py-3 text-sm">Wig #{w.wigId}</td>
                    <td className="py-3 text-sm text-right font-medium">
                      {w.count}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-gray-400 text-center py-8">No data available</p>
          )}
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-slate mb-4">
            Language Distribution
          </h2>
          {data?.locales && data.locales.length > 0 ? (
            <div className="space-y-4">
              {data.locales.map((l) => {
                const total = data.locales.reduce(
                  (sum, x) => sum + x.count,
                  0
                );
                const pct = total > 0 ? (l.count / total) * 100 : 0;
                const labels: Record<string, string> = {
                  en: "English",
                  zh: "Chinese",
                  mi: "Te Reo Māori",
                };
                return (
                  <div key={l.locale}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">
                        {labels[l.locale || "en"] || l.locale}
                      </span>
                      <span className="font-medium">
                        {l.count} ({pct.toFixed(1)}%)
                      </span>
                    </div>
                    <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-forest rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-gray-400 text-center py-8">No data available</p>
          )}
        </div>
      </div>
    </div>
  );
}
