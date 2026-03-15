"use client";

import { useState, useEffect } from "react";
import { Eye, Sparkles, ShoppingBag, TrendingUp } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface AnalyticsData {
  summary: Record<string, number>;
  daily: Array<{ date: string; event: string; count: number }>;
  topWigs: Array<{ wigId: number; count: number }>;
  locales: Array<{ locale: string; count: number }>;
}

export default function AdminDashboard() {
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
          summary: { page_view: 1247, try_on: 382, purchase_click: 89 },
          daily: [],
          topWigs: [],
          locales: [
            { locale: "en", count: 820 },
            { locale: "zh", count: 350 },
            { locale: "mi", count: 77 },
          ],
        });
      }
    }
    fetchData();
  }, [days]);

  const metrics = [
    {
      label: "Page Views",
      value: data?.summary.page_view || 0,
      icon: Eye,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Try-Ons",
      value: data?.summary.try_on || 0,
      icon: Sparkles,
      color: "text-gold",
      bg: "bg-amber-50",
    },
    {
      label: "Purchase Clicks",
      value: data?.summary.purchase_click || 0,
      icon: ShoppingBag,
      color: "text-forest",
      bg: "bg-green-50",
    },
    {
      label: "Conversion Rate",
      value:
        data?.summary.try_on && data?.summary.purchase_click
          ? `${((data.summary.purchase_click / data.summary.try_on) * 100).toFixed(1)}%`
          : "0%",
      icon: TrendingUp,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
  ];

  // Transform daily data for chart
  const chartData = data?.daily
    ? Object.entries(
        data.daily.reduce(
          (acc, item) => {
            if (!acc[item.date]) acc[item.date] = { date: item.date };
            acc[item.date][item.event] = item.count;
            return acc;
          },
          {} as Record<string, Record<string, string | number>>
        )
      ).map(([, v]) => v)
    : [];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-heading font-bold text-slate">
          Dashboard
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

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="bg-white rounded-xl p-6 border border-gray-100"
          >
            <div className="flex items-center gap-3 mb-3">
              <div
                className={`w-10 h-10 rounded-lg ${m.bg} flex items-center justify-center`}
              >
                <m.icon size={20} className={m.color} />
              </div>
              <span className="text-sm text-gray-500">{m.label}</span>
            </div>
            <p className="text-2xl font-bold text-slate">{m.value}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-slate mb-4">
            Daily Activity
          </h2>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Bar
                  dataKey="page_view"
                  fill="#8B9E8B"
                  name="Page Views"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="try_on"
                  fill="#C9A84C"
                  name="Try-Ons"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="purchase_click"
                  fill="#1B3A2D"
                  name="Purchases"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[300px] flex items-center justify-center text-gray-400">
              No data available
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-slate mb-4">
            Traffic by Language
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
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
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
            <div className="h-[200px] flex items-center justify-center text-gray-400">
              No data available
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
