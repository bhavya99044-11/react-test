import React, { useState } from "react";
import { Input } from "../components/common";

const products = [
  {
    id: 1,
    name: "Apple Watch Series 4",
    category: "Digital Product",
    price: 690.0,
    piece: 63,
    colors: ["#1a1a1a", "#9ca3af", "#f87171"],
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=80&h=80&fit=crop",
    imageBg: "#f97316",
  },
  {
    id: 2,
    name: "Microsoft Headsquare",
    category: "Digital Product",
    price: 190.0,
    piece: 13,
    colors: ["#1a1a1a", "#f87171", "#60a5fa", "#fbbf24"],
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=80&h=80&fit=crop",
    imageBg: "#1a1a1a",
  },
  {
    id: 3,
    name: "Women's Dress",
    category: "Fashion",
    price: 640.0,
    piece: 635,
    colors: ["#7f1d1d", "#7dd3fc", "#1e3a8a", "#1d4ed8"],
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=80&h=80&fit=crop",
    imageBg: "#e2e8f0",
  },
  {
    id: 4,
    name: "Samsung A50",
    category: "Mobile",
    price: 400.0,
    piece: 67,
    colors: ["#1e3a8a", "#1a1a1a", "#7f1d1d"],
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=80&h=80&fit=crop",
    imageBg: "#1a1a1a",
  },
  {
    id: 5,
    name: "Camera",
    category: "Electronic",
    price: 420.0,
    piece: 52,
    colors: ["#1e3a8a", "#1a1a1a", "#7f1d1d"],
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=80&h=80&fit=crop",
    imageBg: "#f97316",
  },
  {
    id: 6,
    name: "Microsoft Headsquare",
    category: "Digital Product",
    price: 190.0,
    piece: 13,
    colors: ["#1a1a1a", "#f87171", "#60a5fa", "#fbbf24"],
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=80&h=80&fit=crop",
    imageBg: "#1a1a1a",
  },
  {
    id: 7,
    name: "Women's Dress",
    category: "Fashion",
    price: 640.0,
    piece: 635,
    colors: ["#7f1d1d", "#7dd3fc", "#1e3a8a", "#1d4ed8"],
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=80&h=80&fit=crop",
    imageBg: "#e2e8f0",
  },
];

const ITEMS_PER_PAGE = 7;
const TOTAL = 78;

export default function ProductStock() {
  const [page, setPage] = useState(1);
  const [hovered, setHovered] = useState(null);

  const start = (page - 1) * ITEMS_PER_PAGE + 1;
  const end = Math.min(page * ITEMS_PER_PAGE, TOTAL);
  const totalPages = Math.ceil(TOTAL / ITEMS_PER_PAGE);

  return (
    <div
      className="pt-[30px] flex flex-col pl-[31px] pr-[33px] bg-[#f4f6fb] min-h-screen dark:bg-slate-950"
      style={{ fontFamily: "'DM Sans', 'Nunito', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&display=swap');
        .row-hover { transition: background 0.15s ease, box-shadow 0.15s ease; }
        .row-hover:hover { background: #f8faff; }
        .btn-icon { transition: opacity 0.15s, transform 0.15s; }
        .btn-icon:hover { opacity: 0.75; transform: scale(1.12); }
        .page-btn { transition: background 0.15s, color 0.15s; }
        .page-btn:hover:not(:disabled) { background: #e5e7eb; }
        .color-dot { transition: transform 0.15s; }
        .color-dot:hover { transform: scale(1.3); }
      `}</style>

      <div className="flex justify-between items-center">
        <h1 className="font-[700] text-[29.5px] tracking-[-0.2px] text-gray-900 dark:text-slate-100">
          Product Stock
        </h1>
        <Input
          startIcon="search"
          divClassName="w-[253px] h-[38px] !rounded-[19px]"
          placeholder="Search product name"
        />
      </div>

      <div
        className="w-full mt-6 rounded-2xl overflow-hidden"
        style={{
          background: "#ffffff",
          boxShadow: "0 4px 32px rgba(0,0,0,0.08)",
        }}
      >
        {/* Table */}
        <table className="w-full border-collapse">
          <thead>
            <tr style={{ borderBottom: "1.5px solid #f1f3f6" }}>
              {["Image", "Product Name", "Category", "Price", "Piece", "Available Color", "Action"].map((h) => (
                <th
                  key={h}
                  className="text-left px-5 py-4"
                  style={{
                    fontSize: "13px",
                    fontWeight: 500,
                    color: "#6b7280",
                    letterSpacing: "0.01em",
                    whiteSpace: "nowrap",
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map((p, i) => (
              <tr
                key={`${p.id}-${i}`}
                className="row-hover"
                style={{ borderBottom: i < products.length - 1 ? "1px solid #f3f4f6" : "none" }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Image */}
                <td className="px-5 py-3">
                  <div
                    className="rounded-xl overflow-hidden flex items-center justify-center"
                    style={{
                      width: 52,
                      height: 52,
                      background: p.imageBg,
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      onError={(e) => { e.target.style.display = "none"; }}
                    />
                  </div>
                </td>

                {/* Product Name */}
                <td className="px-5 py-3" style={{ fontSize: "14px", fontWeight: 500, color: "#111827" }}>
                  {p.name}
                </td>

                {/* Category */}
                <td className="px-5 py-3" style={{ fontSize: "14px", color: "#6b7280" }}>
                  {p.category}
                </td>

                {/* Price */}
                <td className="px-5 py-3" style={{ fontSize: "14px", color: "#111827", fontWeight: 500 }}>
                  ${p.price.toFixed(2)}
                </td>

                {/* Piece */}
                <td className="px-5 py-3" style={{ fontSize: "14px", color: "#374151" }}>
                  {p.piece}
                </td>

                {/* Colors */}
                <td className="px-5 py-3">
                  <div className="flex items-center gap-1.5">
                    {p.colors.map((c, ci) => (
                      <span
                        key={ci}
                        className="color-dot rounded-full inline-block"
                        style={{
                          width: 16,
                          height: 16,
                          background: c,
                          border: "1.5px solid rgba(0,0,0,0.08)",
                          cursor: "pointer",
                        }}
                        title={c}
                      />
                    ))}
                  </div>
                </td>

                {/* Actions */}
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    {/* Edit */}
                    <button
                      className="btn-icon"
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 8,
                        border: "1px solid #e5e7eb",
                        background: hovered === i ? "#fff" : "transparent",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        color: "#9ca3af",
                      }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                      </svg>
                    </button>

                    {/* Delete */}
                    <button
                      className="btn-icon"
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 8,
                        border: "1px solid #fee2e2",
                        background: hovered === i ? "#fff5f5" : "transparent",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        color: "#ef4444",
                      }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6"/>
                        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                        <path d="M10 11v6M14 11v6"/>
                        <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Footer */}
        <div
          className="flex items-center justify-between px-5 py-4"
          style={{ borderTop: "1px solid #f1f3f6" }}
        >
          <span style={{ fontSize: "13px", color: "#9ca3af" }}>
            Showing {start}-{String(end).padStart(2, "0")} of {TOTAL}
          </span>

          <div className="flex items-center gap-1">
            <button
              className="page-btn"
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                border: "1px solid #e5e7eb",
                background: "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: page === 1 ? "not-allowed" : "pointer",
                color: page === 1 ? "#d1d5db" : "#374151",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6"/>
              </svg>
            </button>

            <button
              className="page-btn"
              disabled={page === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                border: "1px solid #e5e7eb",
                background: "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: page === totalPages ? "not-allowed" : "pointer",
                color: page === totalPages ? "#d1d5db" : "#374151",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
