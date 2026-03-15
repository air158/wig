"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Plus, Pencil, Trash2, X, Upload } from "lucide-react";
import type { Wig } from "@/lib/db/schema";

interface WigForm {
  name: string;
  nameZh: string;
  nameMi: string;
  description: string;
  descriptionZh: string;
  descriptionMi: string;
  imageUrl: string;
  category: string;
  price: string;
  purchaseUrl: string;
  isActive: boolean;
}

const emptyForm: WigForm = {
  name: "",
  nameZh: "",
  nameMi: "",
  description: "",
  descriptionZh: "",
  descriptionMi: "",
  imageUrl: "",
  category: "general",
  price: "",
  purchaseUrl: "",
  isActive: true,
};

export default function AdminWigsPage() {
  const [wigs, setWigs] = useState<Wig[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<WigForm>(emptyForm);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchWigs();
  }, []);

  async function fetchWigs() {
    try {
      const res = await fetch("/api/admin/wigs");
      if (res.ok) setWigs(await res.json());
    } catch {
      // fail silently
    } finally {
      setLoading(false);
    }
  }

  function openCreate() {
    setForm(emptyForm);
    setEditingId(null);
    setShowModal(true);
  }

  function openEdit(wig: Wig) {
    setForm({
      name: wig.name,
      nameZh: wig.nameZh || "",
      nameMi: wig.nameMi || "",
      description: wig.description || "",
      descriptionZh: wig.descriptionZh || "",
      descriptionMi: wig.descriptionMi || "",
      imageUrl: wig.imageUrl,
      category: wig.category,
      price: wig.price?.toString() || "",
      purchaseUrl: wig.purchaseUrl || "",
      isActive: wig.isActive,
    });
    setEditingId(wig.id);
    setShowModal(true);
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      if (res.ok) {
        const { url } = await res.json();
        setForm((prev) => ({ ...prev, imageUrl: url }));
      }
    } catch {
      // Fall back to local file data URL for demo
      const reader = new FileReader();
      reader.onload = (ev) => {
        setForm((prev) => ({
          ...prev,
          imageUrl: ev.target?.result as string,
        }));
      };
      reader.readAsDataURL(file);
    } finally {
      setUploading(false);
    }
  }

  async function handleSave() {
    if (!form.name || !form.imageUrl) return;
    setSaving(true);

    try {
      const url = editingId
        ? `/api/admin/wigs/${editingId}`
        : "/api/admin/wigs";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setShowModal(false);
        fetchWigs();
      }
    } catch {
      // fail silently
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Are you sure you want to delete this wig?")) return;
    try {
      await fetch(`/api/admin/wigs/${id}`, { method: "DELETE" });
      fetchWigs();
    } catch {
      // fail silently
    }
  }

  if (loading) {
    return (
      <div className="animate-pulse space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-16 bg-gray-100 rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-heading font-bold text-slate">
          Wig Management
        </h1>
        <button onClick={openCreate} className="btn-primary flex items-center gap-2 text-sm">
          <Plus size={16} />
          Add Wig
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">
                  Image
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">
                  Name
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase hidden md:table-cell">
                  Category
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase hidden md:table-cell">
                  Price
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">
                  Status
                </th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {wigs.map((wig) => (
                <tr
                  key={wig.id}
                  className="border-b border-gray-50 hover:bg-gray-50/50"
                >
                  <td className="px-4 py-3">
                    <div className="w-12 h-12 rounded-lg overflow-hidden relative bg-gray-100">
                      <Image
                        src={wig.imageUrl}
                        alt={wig.name}
                        fill
                        unoptimized
                        className="object-cover"
                        sizes="48px"
                      />
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-sm">{wig.name}</p>
                    {wig.nameZh && (
                      <p className="text-xs text-gray-400">{wig.nameZh}</p>
                    )}
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">
                      {wig.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm hidden md:table-cell">
                    {wig.price ? `$${wig.price}` : "-"}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        wig.isActive
                          ? "bg-green-50 text-green-700"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {wig.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEdit(wig)}
                        className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Pencil size={14} className="text-gray-500" />
                      </button>
                      <button
                        onClick={() => handleDelete(wig.id)}
                        className="p-1.5 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={14} className="text-red-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {wigs.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-gray-400">
                    No wigs yet. Add your first wig to get started.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-lg font-semibold">
                {editingId ? "Edit Wig" : "Add New Wig"}
              </h2>
              <button onClick={() => setShowModal(false)}>
                <X size={20} className="text-gray-400" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Image *
                </label>
                {form.imageUrl ? (
                  <div className="relative w-32 h-40 rounded-lg overflow-hidden bg-gray-100">
                    <Image
                      src={form.imageUrl}
                      alt="Preview"
                      fill
                      className="object-cover"
                      unoptimized
                    />
                    <button
                      onClick={() =>
                        setForm((prev) => ({ ...prev, imageUrl: "" }))
                      }
                      className="absolute top-1 right-1 bg-white rounded-full p-1"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ) : (
                  <label className="flex items-center gap-2 px-4 py-3 border border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                    <Upload size={16} className="text-gray-400" />
                    <span className="text-sm text-gray-500">
                      {uploading ? "Uploading..." : "Upload image"}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload}
                      disabled={uploading}
                    />
                  </label>
                )}
              </div>

              {/* Names */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Name (EN) *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:border-gold focus:ring-1 focus:ring-gold outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Name (ZH)
                  </label>
                  <input
                    type="text"
                    value={form.nameZh}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, nameZh: e.target.value }))
                    }
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:border-gold focus:ring-1 focus:ring-gold outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Name (MI)
                  </label>
                  <input
                    type="text"
                    value={form.nameMi}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, nameMi: e.target.value }))
                    }
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:border-gold focus:ring-1 focus:ring-gold outline-none"
                  />
                </div>
              </div>

              {/* Descriptions */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Description (EN)
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:border-gold focus:ring-1 focus:ring-gold outline-none resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Description (ZH)
                  </label>
                  <textarea
                    value={form.descriptionZh}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        descriptionZh: e.target.value,
                      }))
                    }
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:border-gold focus:ring-1 focus:ring-gold outline-none resize-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Description (MI)
                  </label>
                  <textarea
                    value={form.descriptionMi}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        descriptionMi: e.target.value,
                      }))
                    }
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:border-gold focus:ring-1 focus:ring-gold outline-none resize-none"
                  />
                </div>
              </div>

              {/* Category, Price, URL */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Category
                  </label>
                  <input
                    type="text"
                    value={form.category}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        category: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:border-gold focus:ring-1 focus:ring-gold outline-none"
                    placeholder="e.g., wavy, straight, curly"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Price (NZD)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={form.price}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, price: e.target.value }))
                    }
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:border-gold focus:ring-1 focus:ring-gold outline-none"
                    placeholder="299.00"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Purchase URL
                  </label>
                  <input
                    type="url"
                    value={form.purchaseUrl}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        purchaseUrl: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:border-gold focus:ring-1 focus:ring-gold outline-none"
                    placeholder="https://shop.example.com/wig-1"
                  />
                </div>
              </div>

              {/* Active Toggle */}
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      isActive: e.target.checked,
                    }))
                  }
                  className="rounded"
                />
                <span className="text-sm text-gray-700">Active</span>
              </label>
            </div>

            <div className="flex justify-end gap-3 p-6 border-t">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 text-sm text-gray-500 hover:text-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving || !form.name || !form.imageUrl}
                className="btn-primary text-sm disabled:opacity-50"
              >
                {saving ? "Saving..." : editingId ? "Update" : "Create"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
