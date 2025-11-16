"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";

type Plot = {
  plot: string;
  location: string;
  r: number;
  a: number;
  p: number;
  d: number;
  rate: number;
  rateUnit: "Per Aana" | "Per Ropani";
  price: number;
  isLumpSum: boolean;
  rajaswo: number;
  legalFee: number;
  labkar: number;
  isLabkarPaidByBuyer: boolean;
};

type Purchase = {
  id: number;
  bainaDate: string;
  buyer: string;
  seller: string;
  project: string;
  plots: Plot[];
  totalPrice: number;
  totalInvestment: number;
  remarks: string;
  passedDate?: string;
};

export default function Page() {
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [selected, setSelected] = useState<Purchase | null>(null);

  /* Load saved data */
  useEffect(() => {
    const stored = localStorage.getItem("purchases");
    if (stored) {
      try {
        const parsed: Purchase[] = JSON.parse(stored);
        if (Array.isArray(parsed)) setPurchases(parsed);
      } catch (e) {
        console.error("Failed to parse purchases", e);
      }
    }
  }, []);

  /* Totals */
  const totals = purchases.reduce(
    (acc, pur) => {
      pur.plots.forEach((pl) => {
        const daam = pl.d + pl.p * 4 + pl.a * 16 + pl.r * 256;
        acc.totalDaam += daam;
        acc.totalPrice += pl.price;
        acc.totalRajaswo += pl.rajaswo;
        acc.totalLegalFee += pl.legalFee;
        acc.totalLabkar += pl.labkar;
      });
      return acc;
    },
    {
      totalDaam: 0,
      totalPrice: 0,
      totalRajaswo: 0,
      totalLegalFee: 0,
      totalLabkar: 0,
    }
  );

  const totalR = Math.floor(totals.totalDaam / 256);
  const remR = totals.totalDaam % 256;
  const totalA = Math.floor(remR / 16);
  const remA = remR % 16;
  const totalP = Math.floor(remA / 4);
  const totalD = remA % 4;

  const grandTotal =
    totals.totalPrice +
    totals.totalRajaswo +
    totals.totalLegalFee +
    totals.totalLabkar;

  /* Render Plot Rows */
  const renderPlotRows = () => {
    let sn = 1;
    return purchases.flatMap((pur) =>
      pur.plots.map((pl, idx) => {
        const isFirst = idx === 0;
        const rowSpan = pur.plots.length;

        return (
          <tr
            key={`${pur.id}-${pl.plot}`}
            className="hover:bg-emerald-50 cursor-pointer transition"
            onClick={() => setSelected(pur)}
          >
            <td className="border px-2 py-1">{sn++}</td>

            {isFirst && (
              <>
                <td className="border px-2 py-1" rowSpan={rowSpan}>
                  {pur.bainaDate}
                </td>
                <td className="border px-2 py-1" rowSpan={rowSpan}>
                  {pur.buyer}
                </td>
                <td className="border px-2 py-1" rowSpan={rowSpan}>
                  {pur.seller}
                </td>
                <td className="border px-2 py-1" rowSpan={rowSpan}>
                  {pur.project}
                </td>
              </>
            )}

            <td className="border px-2 py-1">{pl.location}</td>
            <td className="border px-2 py-1">{pl.plot}</td>
            <td className="border px-2 py-1">{pl.r}</td>
            <td className="border px-2 py-1">{pl.a}</td>
            <td className="border px-2 py-1">{pl.p}</td>
            <td className="border px-2 py-1">{pl.d}</td>
            <td className="border px-2 py-1 text-right">
              {pl.rate.toLocaleString()} {pl.rateUnit}
            </td>
            <td className="border px-2 py-1 text-right">
              {pl.price.toLocaleString()}
            </td>
            <td className="border px-2 py-1 text-right">
              {pl.rajaswo.toLocaleString()}
            </td>
            <td className="border px-2 py-1 text-right">
              {pl.legalFee.toLocaleString()}
            </td>
            <td className="border px-2 py-1 text-right">
              {pl.labkar.toLocaleString()}
            </td>

            {isFirst && (
              <>
                <td
                  className="border px-2 py-1 text-right font-medium text-emerald-700"
                  rowSpan={rowSpan}
                >
                  {pur.totalInvestment.toLocaleString()}
                </td>
                <td className="border px-2 py-1" rowSpan={rowSpan}>
                  {pur.passedDate ?? "-"}
                </td>
              </>
            )}
          </tr>
        );
      })
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-sm p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold text-emerald-700">
            Purchase Records
          </h1>
          <Link
            href="/purchase/new"
            className="bg-emerald-600 text-white px-4 py-2 rounded-md hover:bg-emerald-700"
          >
            + New Purchase
          </Link>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full border text-sm text-slate-700">
            <thead className="bg-slate-100">
              <tr>
                {[
                  "S.N.",
                  "Baina Date",
                  "Buyer",
                  "Seller",
                  "Project",
                  "Location",
                  "Kitta No.",
                  "R",
                  "A",
                  "P",
                  "D",
                  "Rate (NPR)",
                  "Price",
                  "Rajaswo",
                  "Legal Fee",
                  "Labkar",
                  "Total Investment",
                  "Passed Date",
                ].map((h) => (
                  <th key={h} className="border px-2 py-2 text-left">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>{renderPlotRows()}</tbody>
            <tfoot className="bg-slate-100 font-semibold">
              <tr>
                <td colSpan={7} className="border px-2 py-2 text-right">
                  Total
                </td>
                <td className="border px-2 py-2 text-right">{totalR}</td>
                <td className="border px-2 py-2 text-right">{totalA}</td>
                <td className="border px-2 py-2 text-right">{totalP}</td>
                <td className="border px-2 py-2 text-right">{totalD}</td>
                <td className="border px-2 py-2"></td>
                <td className="border px-2 py-2 text-right">
                  {totals.totalPrice.toLocaleString()}
                </td>
                <td className="border px-2 py-2 text-right">
                  {totals.totalRajaswo.toLocaleString()}
                </td>
                <td className="border px-2 py-2 text-right">
                  {totals.totalLegalFee.toLocaleString()}
                </td>
                <td className="border px-2 py-2 text-right">
                  {totals.totalLabkar.toLocaleString()}
                </td>
                <td className="border px-2 py-2 text-right text-emerald-700">
                  {grandTotal.toLocaleString()}
                </td>
                <td className="border px-2 py-2"></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* MODAL */}
      {selected && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-2xl p-6 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelected(null)}
              className="absolute top-3 right-3 text-slate-500 hover:text-slate-700"
            >
              ✕
            </button>
            <h2 className="text-xl font-semibold mb-3 text-emerald-700">
              Purchase Details
            </h2>

            <div className="space-y-2 text-sm text-slate-700">
              <p><strong>Buyer:</strong> {selected.buyer}</p>
              <p><strong>Seller:</strong> {selected.seller}</p>
              <p><strong>Project:</strong> {selected.project}</p>
              <p><strong>Baina Date:</strong> {selected.bainaDate}</p>
              <p><strong>Passed Date:</strong> {selected.passedDate ?? "-"}</p>
              <p><strong>Total Investment:</strong> NPR {selected.totalInvestment.toLocaleString()}</p>
              <p><strong>Remarks:</strong> {selected.remarks || "-"}</p>

              <h3 className="font-medium mt-4 text-emerald-600">Plots (Kitta)</h3>
              {selected.plots.map((pl, i) => (
                <div key={i} className="border rounded p-2 bg-gray-50 space-y-1 text-xs">
                  <p><strong>Kitta:</strong> {pl.plot} | <strong>Location:</strong> {pl.location}</p>
                  <p><strong>Area:</strong> {pl.r}-{pl.a}-{pl.p}-{pl.d}</p>
                  <p><strong>Rate:</strong> {pl.rate.toLocaleString()} ({pl.rateUnit})</p>
                  <p><strong>Price:</strong> {pl.price.toLocaleString()}</p>
                  <p><strong>Rajaswo:</strong> {pl.rajaswo.toLocaleString()}</p>
                  <p><strong>Legal Fee:</strong> {pl.legalFee.toLocaleString()}</p>
                  <p><strong>Labkar:</strong> {pl.labkar.toLocaleString()} {pl.isLabkarPaidByBuyer ? "(Buyer Paid)" : ""}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
