// // "use client";
// // import React, { useState, useEffect, ChangeEvent } from "react";

// // export default function Page() {
// //   /* ---------- Projects (saved in localStorage) ---------- */
// //   const [projects, setProjects] = useState<string[]>(() => {
// //     const saved = localStorage.getItem("projects");
// //     return saved ? JSON.parse(saved) : ["Project A", "Project B", "Project C", "Project D", "Project E"];
// //   });

// //   /* ---------- Global form (only project, buyer, seller, date, remarks) ---------- */
// //   const [form, setForm] = useState({
// //     bainaDate: "",
// //     buyer: "",
// //     seller: "",
// //     project: "",
// //     customProject: "",
// //     remarks: "",
// //   });

// //   /* ---------- Plots (now include rajaswo, legalFee, labkar) ---------- */
// //   const [plots, setPlots] = useState<
// //     Array<{
// //       id: string;
// //       plot: string;
// //       location: string;
// //       r: string;
// //       a: string;
// //       p: string;
// //       d: string;
// //       rate: string;
// //       rateUnit: "Per Aana" | "Per Ropani";
// //       price: string;
// //       isLumpSum?: boolean;
// //       rajaswo: string;
// //       legalFee: string;
// //       labkar: string;
// //       isLabkarPaidByBuyer: boolean;
// //     }>
// //   >([
// //     {
// //       id: "1",
// //       plot: "",
// //       location: "",
// //       r: "",
// //       a: "",
// //       p: "",
// //       d: "",
// //       rate: "",
// //       rateUnit: "Per Aana",
// //       price: "",
// //       isLumpSum: false,
// //       rajaswo: "",
// //       legalFee: "",
// //       labkar: "",
// //       isLabkarPaidByBuyer: false,
// //     },
// //   ]);

// //   const [errors, setErrors] = useState<{ [key: string]: string }>({});
// //   const [plotErrors, setPlotErrors] = useState<{ [rowId: string]: { [field: string]: string } }>({});

// //   const DAAM_TO_PAI = 4;
// //   const PAI_TO_AANA = 4;
// //   const AANA_TO_ROPANI = 16;

// //   /* ---------- Persist projects ---------- */
// //   useEffect(() => {
// //     localStorage.setItem("projects", JSON.stringify(projects));
// //   }, [projects]);

// //   /* ---------- Plot helpers ---------- */
// //   const addPlotRow = () => {
// //     const newRow = {
// //       id: Date.now().toString(),
// //       plot: "",
// //       location: "",
// //       r: "",
// //       a: "",
// //       p: "",
// //       d: "",
// //       rate: "",
// //       rateUnit: "Per Aana" as const,
// //       price: "",
// //       isLumpSum: false,
// //       rajaswo: "",
// //       legalFee: "",
// //       labkar: "",
// //       isLabkarPaidByBuyer: false,
// //     };
// //     setPlots((prev) => [...prev, newRow]);
// //   };

// //   const removePlotRow = (id: string) => {
// //     if (plots.length === 1) {
// //       alert("At least one plot is required.");
// //       return;
// //     }
// //     setPlots((prev) => prev.filter((p) => p.id !== id));
// //     setPlotErrors((prev) => {
// //       const { [id]: _, ...rest } = prev;
// //       return rest;
// //     });
// //   };

// //   const toggleLumpSum = (id: string) => {
// //     setPlots((prev) =>
// //       prev.map((row) =>
// //         row.id === id
// //           ? { ...row, isLumpSum: !row.isLumpSum, price: !row.isLumpSum ? "" : row.price }
// //           : row
// //       )
// //     );
// //   };

// //   /* ---------- Input type helpers ---------- */
// //   const isCheckbox = (
// //     e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
// //   ): e is ChangeEvent<HTMLInputElement> => (e.target as HTMLInputElement).type === "checkbox";

// //   const handleChange = (
// //     e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
// //   ) => {
// //     const { name, value, type } = e.target;
// //     const checked = isCheckbox(e) ? e.target.checked : undefined;

// //     setForm((prev) => ({
// //       ...prev,
// //       [name]: type === "checkbox" ? checked : value,
// //     }));
// //     setErrors((prev) => ({ ...prev, [name]: "" }));
// //   };

// //   const handlePlotChange = (
// //     id: string,
// //     field: keyof typeof plots[number],
// //     value: string | "Per Aana" | "Per Ropani" | boolean
// //   ) => {
// //     setPlots((prev) =>
// //       prev.map((row) =>
// //         row.id === id
// //           ? {
// //               ...row,
// //               [field]: value,
// //               ...(field === "isLabkarPaidByBuyer" && !value ? { labkar: "" } : {}),
// //             }
// //           : row
// //       )
// //     );
// //     setPlotErrors((prev) => ({
// //       ...prev,
// //       [id]: { ...(prev[id] || {}), [field]: "" },
// //     }));
// //   };

// //   /* ---------- Auto-calc price (and clear labkar when unchecked) ---------- */
// //   useEffect(() => {
// //     plots.forEach((row) => {
// //       if (row.isLumpSum) {
// //         setPlotErrors((prev) => ({
// //           ...prev,
// //           [row.id]: { ...(prev[row.id] || {}), price: "" },
// //         }));
// //         return;
// //       }

// //       const r = Number(row.r) || 0;
// //       const a = Number(row.a) || 0;
// //       const p = Number(row.p) || 0;
// //       const d = Number(row.d) || 0;
// //       const rate = Number(row.rate) || 0;

// //       const newRowErrors: { [field: string]: string } = {};
// //       if (r < 0) newRowErrors.r = "Cannot be negative";
// //       if (a < 0) newRowErrors.a = "Cannot be negative";
// //       if (p < 0) newRowErrors.p = "Cannot be negative";
// //       if (d < 0) newRowErrors.d = "Cannot be negative";
// //       if (rate < 0) newRowErrors.rate = "Cannot be negative";
// //       if (a > 15) newRowErrors.a = "Aana ≤ 15";
// //       if (p > 3) newRowErrors.p = "Paisa ≤ 3";
// //       if (d > 3) newRowErrors.d = "Daam ≤ 3";

// //       if (Object.keys(newRowErrors).length > 0) {
// //         setPlotErrors((prev) => ({ ...prev, [row.id]: newRowErrors }));
// //         handlePlotChange(row.id, "price", "");
// //         return;
// //       }

// //       const totalAana =
// //         r * AANA_TO_ROPANI + a + p / PAI_TO_AANA + d / (PAI_TO_AANA * DAAM_TO_PAI);
// //       let calculatedPrice = 0;

// //       if (row.rateUnit === "Per Aana") {
// //         calculatedPrice = totalAana * rate;
// //       } else {
// //         const totalRopani = totalAana / AANA_TO_ROPANI;
// //         calculatedPrice = totalRopani * rate;
// //       }

// //       if (rate > 0 && (r > 0 || a > 0 || p > 0 || d > 0)) {
// //         handlePlotChange(row.id, "price", calculatedPrice.toFixed(2));
// //       } else {
// //         handlePlotChange(row.id, "price", "");
// //       }
// //     });
// //   }, [plots]);

// //   /* ---------- Total investment (price + expenses per plot) ---------- */
// //   const totalInvestment = plots.reduce((sum, row) => {
// //     const plotPrice = Number(row.price) || 0;
// //     const raj = Number(row.rajaswo) || 0;
// //     const leg = Number(row.legalFee) || 0;
// //     const lab = row.isLabkarPaidByBuyer ? Number(row.labkar) || 0 : 0;
// //     return sum + plotPrice + raj + leg + lab;
// //   }, 0);

// //   /* ---------- Submit ---------- */
// //   const handleSubmit = (e: React.FormEvent) => {
// //     e.preventDefault();

// //     /* ---- Global validation ---- */
// //     const newErrors: { [key: string]: string } = {};
// //     const required = ["bainaDate", "buyer", "seller", "project"];
// //     required.forEach((f) => {
// //       if (!form[f as keyof typeof form]) {
// //         newErrors[f] = `${f.charAt(0).toUpperCase() + f.slice(1)} is required`;
// //       }
// //     });
// //     if (form.project === "Add New Project" && !form.customProject.trim()) {
// //       newErrors.customProject = "Enter project name";
// //     }

// //     /* ---- Plot validation ---- */
// //     const newPlotErrors: { [rowId: string]: { [field: string]: string } } = {};
// //     for (const row of plots) {
// //       if (!row.plot) newPlotErrors[row.id] = { ...newPlotErrors[row.id], plot: "Required" };
// //       if (!row.location) newPlotErrors[row.id] = { ...newPlotErrors[row.id], location: "Required" };

// //       if (row.isLumpSum) {
// //         if (!row.price) newPlotErrors[row.id] = { ...newPlotErrors[row.id], price: "Enter lump-sum price" };
// //       } else {
// //         if (!row.r && !row.a && !row.p && !row.d)
// //           newPlotErrors[row.id] = { ...newPlotErrors[row.id], r: "Area required" };
// //         if (!row.rate) newPlotErrors[row.id] = { ...newPlotErrors[row.id], rate: "Rate required" };
// //         if (!row.price) newPlotErrors[row.id] = { ...newPlotErrors[row.id], price: "Price required" };
// //       }
// //     }

// //     if (Object.keys(newErrors).length > 0 || Object.keys(newPlotErrors).length > 0) {
// //       setErrors(newErrors);
// //       setPlotErrors(newPlotErrors);
// //       return;
// //     }

// //     /* ---- Save new project if needed ---- */
// //     let finalProject = form.project;
// //     if (form.project === "Add New Project") {
// //       finalProject = form.customProject.trim();
// //       if (!projects.includes(finalProject)) {
// //         setProjects((prev) => [...prev, finalProject]);
// //       }
// //     }

// //     /* ---- Build purchase object ---- */
// //     const newPurchase = {
// //       id: Date.now(),
// //       bainaDate: form.bainaDate,
// //       buyer: form.buyer,
// //       seller: form.seller,
// //       project: finalProject,
// //       plots: plots.map((p) => ({
// //         plot: p.plot,
// //         location: p.location,
// //         r: Number(p.r),
// //         a: Number(p.a),
// //         p: Number(p.p),
// //         d: Number(p.d),
// //         rate: Number(p.rate),
// //         rateUnit: p.rateUnit,
// //         price: Number(p.price),
// //         isLumpSum: !!p.isLumpSum,
// //         rajaswo: Number(p.rajaswo) || 0,
// //         legalFee: Number(p.legalFee) || 0,
// //         labkar: p.isLabkarPaidByBuyer ? Number(p.labkar) || 0 : 0,
// //       })),
// //       totalPrice: plots.reduce((s, r) => s + (Number(r.price) || 0), 0),
// //       totalInvestment,
// //       remarks: form.remarks,
// //     };

// //     const existing = JSON.parse(localStorage.getItem("purchases") || "[]");
// //     localStorage.setItem("purchases", JSON.stringify([...existing, newPurchase]));

// //     /* ---- Reset form ---- */
// //     setForm({
// //       bainaDate: "",
// //       buyer: "",
// //       seller: "",
// //       project: "",
// //       customProject: "",
// //       remarks: "",
// //     });
// //     setPlots([
// //       {
// //         id: Date.now().toString(),
// //         plot: "",
// //         location: "",
// //         r: "",
// //         a: "",
// //         p: "",
// //         d: "",
// //         rate: "",
// //         rateUnit: "Per Aana",
// //         price: "",
// //         isLumpSum: false,
// //         rajaswo: "",
// //         legalFee: "",
// //         labkar: "",
// //         isLabkarPaidByBuyer: false,
// //       },
// //     ]);
// //     setErrors({});
// //     setPlotErrors({});
// //     alert("Purchase saved successfully!");
// //   };

// //   /* ---------- Render ---------- */
// //   return (
// //     <div className="min-h-screen bg-slate-50 p-8">
// //       <div className="max-w-5xl mx-auto bg-white p-6 rounded-2xl shadow-sm">
// //         <h1 className="text-2xl font-semibold mb-6">New Purchase Record</h1>

// //         <form className="space-y-6" onSubmit={handleSubmit}>
// //           {/* PROJECT */}
// //           <div>
// //             <label className="text-sm font-medium text-slate-600">Project</label>
// //             <select
// //               name="project"
// //               value={form.project}
// //               onChange={handleChange}
// //               className="border rounded-md px-3 py-2 w-full mt-1"
// //             >
// //               <option value="" disabled>
// //                 Select Project
// //               </option>
// //               {projects.map((p) => (
// //                 <option key={p} value={p}>
// //                   {p}
// //                 </option>
// //               ))}
// //               <option value="Add New Project">Add New Project</option>
// //             </select>
// //             {errors.project && <p className="text-red-600 text-xs mt-1">{errors.project}</p>}
// //             {form.project === "Add New Project" && (
// //               <input
// //                 name="customProject"
// //                 placeholder="New Project Name"
// //                 value={form.customProject}
// //                 onChange={handleChange}
// //                 className="border rounded-md px-3 py-2 w-full mt-2"
// //               />
// //             )}
// //             {errors.customProject && <p className="text-red-600 text-xs mt-1">{errors.customProject}</p>}
// //           </div>

// //           {/* BUYER / SELLER / DATE */}
// //           <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
// //             <div>
// //               <label className="text-sm font-medium text-slate-600">Buyer</label>
// //               <input
// //                 name="buyer"
// //                 value={form.buyer}
// //                 onChange={handleChange}
// //                 className="border rounded-md px-3 py-2 w-full mt-1"
// //                 placeholder="Buyer Name"
// //               />
// //               {errors.buyer && <p className="text-red-600 text-xs mt-1">{errors.buyer}</p>}
// //             </div>
// //             <div>
// //               <label className="text-sm font-medium text-slate-600">Seller</label>
// //               <input
// //                 name="seller"
// //                 value={form.seller}
// //                 onChange={handleChange}
// //                 className="border rounded-md px-3 py-2 w-full mt-1"
// //                 placeholder="Seller Name"
// //               />
// //               {errors.seller && <p className="text-red-600 text-xs mt-1">{errors.seller}</p>}
// //             </div>
// //             <div>
// //               <label className="text-sm font-medium text-slate-600">Baina Date</label>
// //               <input
// //                 type="date"
// //                 name="bainaDate"
// //                 value={form.bainaDate}
// //                 onChange={handleChange}
// //                 className="border rounded-md px-3 py-2 w-full mt-1"
// //               />
// //               {errors.bainaDate && <p className="text-red-600 text-xs mt-1">{errors.bainaDate}</p>}
// //             </div>
// //           </div>

// //           {/* PLOTS */}
// //           <div className="space-y-4">
// //             <div className="flex justify-between items-center">
// //               <h2 className="text-lg font-medium text-slate-700">Plots (Kitta)</h2>
// //               <button
// //                 type="button"
// //                 onClick={addPlotRow}
// //                 className="text-emerald-600 hover:text-emerald-700 text-sm font-medium"
// //               >
// //                 + Add
// //               </button>
// //             </div>

// //             {plots.map((row, idx) => (
// //               <div key={row.id} className="border rounded-lg p-4 bg-gray-50 space-y-4">
// //                 <div className="flex justify-between items-center">
// //                   <span className="text-sm font-medium text-slate-600">{idx + 1}.</span>
// //                   {plots.length > 1 && (
// //                     <button
// //                       type="button"
// //                       onClick={() => removePlotRow(row.id)}
// //                       className="text-red-600 hover:text-red-700 text-sm"
// //                     >
// //                       Remove
// //                     </button>
// //                   )}
// //                 </div>

// //                 {/* Kitta & Location */}
// //                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
// //                   <div>
// //                     <label className="text-xs text-slate-600">Kitta No.</label>
// //                     <input
// //                       value={row.plot}
// //                       onChange={(e) => handlePlotChange(row.id, "plot", e.target.value)}
// //                       className="border rounded-md px-2 py-1 w-full text-sm mt-1"
// //                       placeholder="Kitta No."
// //                     />
// //                     {plotErrors[row.id]?.plot && (
// //                       <p className="text-red-600 text-xs">{plotErrors[row.id].plot}</p>
// //                     )}
// //                   </div>
// //                   <div>
// //                     <label className="text-xs text-slate-600">Location</label>
// //                     <input
// //                       value={row.location}
// //                       onChange={(e) => handlePlotChange(row.id, "location", e.target.value)}
// //                       className="border rounded-md px-2 py-1 w-full text-sm mt-1"
// //                       placeholder="Location"
// //                     />
// //                     {plotErrors[row.id]?.location && (
// //                       <p className="text-red-600 text-xs">{plotErrors[row.id].location}</p>
// //                     )}
// //                   </div>
// //                 </div>

// //                 {/* Area (R A P D) */}
// //                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
// //                   {(["r", "a", "p", "d"] as const).map((k) => (
// //                     <div key={k}>
// //                       <label className="text-xs text-slate-600">{k.toUpperCase()}</label>
// //                       <input
// //                         type="number"
// //                         step="1"
// //                         value={row[k]}
// //                         onChange={(e) => handlePlotChange(row.id, k, e.target.value)}
// //                         className="border rounded-md px-2 py-1 w-full text-sm mt-1"
// //                         placeholder={k.toUpperCase()}
// //                         max={k === "a" ? 15 : k === "p" || k === "d" ? 3 : undefined}
// //                         disabled={row.isLumpSum}
// //                       />
// //                       {plotErrors[row.id]?.[k] && (
// //                         <p className="text-red-600 text-xs">{plotErrors[row.id][k]}</p>
// //                       )}
// //                     </div>
// //                   ))}
// //                 </div>

// //                 {/* Lump Sum toggle + Rate / Price */}
// //                 <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
// //                   <div className="flex items-center space-x-2">
// //                     <input
// //                       type="checkbox"
// //                       checked={row.isLumpSum ?? false}
// //                       onChange={() => toggleLumpSum(row.id)}
// //                       className="h-4 w-4 text-emerald-600"
// //                     />
// //                     <label className="text-xs text-slate-600">Lump Sum</label>
// //                   </div>

// //                   {!row.isLumpSum && (
// //                     <>
// //                       <div>
// //                         <label className="text-xs text-slate-600">Rate</label>
// //                         <div className="flex gap-1 mt-1">
// //                           <input
// //                             type="number"
// //                             value={row.rate}
// //                             onChange={(e) => handlePlotChange(row.id, "rate", e.target.value)}
// //                             className="border rounded-md px-2 py-1 w-full text-sm"
// //                             placeholder="Rate"
// //                           />
// //                           <select
// //                             value={row.rateUnit}
// //                             onChange={(e) =>
// //                               handlePlotChange(
// //                                 row.id,
// //                                 "rateUnit",
// //                                 e.target.value as "Per Aana" | "Per Ropani"
// //                               )
// //                             }
// //                             className="border rounded-md px-2 py-1 text-sm"
// //                           >
// //                             <option value="Per Aana">/Aana</option>
// //                             <option value="Per Ropani">/Ropani</option>
// //                           </select>
// //                         </div>
// //                         {plotErrors[row.id]?.rate && (
// //                           <p className="text-red-600 text-xs">{plotErrors[row.id].rate}</p>
// //                         )}
// //                       </div>

// //                       <div>
// //                         <label className="text-xs text-slate-600">Price</label>
// //                         <input
// //                           type="text"
// //                           value={row.price}
// //                           onChange={(e) => handlePlotChange(row.id, "price", e.target.value)}
// //                           className="border rounded-md px-2 py-1 w-full text-sm mt-1"
// //                           placeholder="Price"
// //                           readOnly
// //                         />
// //                         {plotErrors[row.id]?.price && (
// //                           <p className="text-red-600 text-xs">{plotErrors[row.id].price}</p>
// //                         )}
// //                       </div>
// //                     </>
// //                   )}

// //                   {row.isLumpSum && (
// //                     <div className="col-span-2">
// //                       <label className="text-xs text-slate-600">Lump Sum Price</label>
// //                       <input
// //                         type="number"
// //                         value={row.price}
// //                         onChange={(e) => handlePlotChange(row.id, "price", e.target.value)}
// //                         className="border rounded-md px-2 py-1 w-full text-sm mt-1"
// //                         placeholder="Total Price"
// //                       />
// //                       {plotErrors[row.id]?.price && (
// //                         <p className="text-red-600 text-xs">{plotErrors[row.id].price}</p>
// //                       )}
// //                     </div>
// //                   )}
// //                 </div>

// //                 {/* ----- EXPENSES (per plot) ----- */}
// //                 <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
// //                   <div>
// //                     <label className="text-xs text-slate-600">Rajaswo</label>
// //                     <input
// //                       type="number"
// //                       value={row.rajaswo}
// //                       onChange={(e) => handlePlotChange(row.id, "rajaswo", e.target.value)}
// //                       className="border rounded-md px-2 py-1 w-full text-sm mt-1"
// //                     />
// //                   </div>
// //                   <div>
// //                     <label className="text-xs text-slate-600">Legal Fee</label>
// //                     <input
// //                       type="number"
// //                       value={row.legalFee}
// //                       onChange={(e) => handlePlotChange(row.id, "legalFee", e.target.value)}
// //                       className="border rounded-md px-2 py-1 w-full text-sm mt-1"
// //                     />
// //                   </div>
// //                   <div>
// //                     <label className="text-xs text-slate-600 flex items-center gap-2">
// //                       <input
// //                         type="checkbox"
// //                         checked={row.isLabkarPaidByBuyer}
// //                         onChange={(e) =>
// //                           handlePlotChange(row.id, "isLabkarPaidByBuyer", e.target.checked)
// //                         }
// //                         className="h-4 w-4 text-emerald-600"
// //                       />
// //                       Labkar (Buyer Paid)
// //                     </label>
// //                     {row.isLabkarPaidByBuyer && (
// //                       <input
// //                         type="number"
// //                         value={row.labkar}
// //                         onChange={(e) => handlePlotChange(row.id, "labkar", e.target.value)}
// //                         className="border rounded-md px-2 py-1 w-full text-sm mt-1"
// //                       />
// //                     )}
// //                   </div>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>

// //           {/* REMARKS */}
// //           <div>
// //             <label className="text-sm text-slate-600">Remarks</label>
// //             <textarea
// //               name="remarks"
// //               value={form.remarks}
// //               onChange={handleChange}
// //               className="border rounded-md px-3 py-2 w-full mt-1"
// //               rows={2}
// //             />
// //           </div>

// //           {/* TOTAL */}
// //           <div className="text-right mt-4">
// //             <p className="text-slate-700 font-semibold">
// //               Total Investment:{" "}
// //               <span className="text-emerald-600">NPR {totalInvestment.toFixed(2)}</span>
// //             </p>
// //           </div>

// //           {/* SUBMIT */}
// //           <div className="text-right">
// //             <button
// //               type="submit"
// //               className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg"
// //             >
// //               Save Record
// //             </button>
// //           </div>
// //         </form>
// //       </div>
// //     </div>
// //   );
// // }

// "use client";

// import React, { useState, useEffect, ChangeEvent } from "react";
// // src/types/index.ts
// export interface Kitta {
//   id?: number;
//   kitta_no: string;
//   location: string;
//   ropani: number;
//   aana: number;
//   paisa: number;
//   dam: number;
//   rate: number;
//   rateUnit: 'Per Aana' | 'Per Ropani';
//   price: number;
//   isLumpSum: boolean;
//   rajaswo: number;
//   legalFee: number;
//   labkar: number;
//   isLabkarPaidByBuyer: boolean;
// }

// export interface Purchase {
//   id: number;
//   bainaDate: string;
//   passedDate?: string;
//   buyer: string;
//   seller: string;
//   project: {
//     id: number;
//     name: string;
//   };
//   remarks?: string;
//   totalPrice: number;
//   totalInvestment: number;
//   kittas: Kitta[];
// }

// export interface PaginatedResponse<T> {
//   data: T[];
//   meta: {
//     total: number;
//     page: number;
//     limit: number;
//     totalPages: number;
//   };
// }

// const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3002";

// const DAAM_TO_PAI = 4;
// const PAI_TO_AANA = 4;
// const AANA_TO_ROPANI = 16;

// interface Project {
//   id: number;
//   name: string;
// }

// interface Props {
//   initialData?: Purchase;
//   onSubmit: () => void;
// }

// export default function PurchaseForm({ initialData, onSubmit }: Props) {
//   const [projects, setProjects] = useState<Project[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [errors, setErrors] = useState<{ [key: string]: string }>({});
//   const [plotErrors, setPlotErrors] = useState<{ [rowId: string]: { [field: string]: string } }>({});

//   const [form, setForm] = useState({
//     bainaDate: initialData?.bainaDate || "",
//     buyer: initialData?.buyer || "",
//     seller: initialData?.seller || "",
//     project: initialData?.project.name || "",
//     customProject: "",
//     remarks: initialData?.remarks || "",
//   });

//   const [plots, setPlots] = useState<Kitta[]>(
//     initialData?.kittas.length
//       ? initialData.kittas.map((k) => ({
//           ...k,
//           id: k.id || Date.now(),
//           rateUnit: k.rateUnit || "Per Aana",
//           isLumpSum: k.isLumpSum || false,
//           isLabkarPaidByBuyer: k.labkar > 0,
//         }))
//       : [
//           {
//             id: Date.now(),
//             kitta_no: "",
//             location: "",
//             ropani: 0,
//             aana: 0,
//             paisa: 0,
//             dam: 0,
//             rate: 0,
//             rateUnit: "Per Aana",
//             price: 0,
//             isLumpSum: false,
//             rajaswo: 0,
//             legalFee: 0,
//             labkar: 0,
//             isLabkarPaidByBuyer: false,
//           },
//         ]
//   );

//   // Fetch projects
//   useEffect(() => {
//     const fetchProjects = async () => {
//       try {
//         const res = await fetch(`${API_URL}/project`);
//         const data = await res.json();
//         setProjects(data.data || data);
//       } catch (err) {
//         console.error("Failed to load projects", err);
//       }
//     };
//     fetchProjects();
//   }, []);

//   // Auto-calculate price
//   useEffect(() => {
//     setPlots((prev) =>
//       prev.map((row) => {
//         if (row.isLumpSum) {
//           setPlotErrors((pe) => ({
//             ...pe,
//             [row.id!]: { ...(pe[row.id!] || {}), price: "" },
//           }));
//           return row;
//         }

//         const r = row.ropani || 0;
//         const a = row.aana || 0;
//         const p = row.paisa || 0;
//         const d = row.dam || 0;
//         const rate = row.rate || 0;

//         const newErrors: { [field: string]: string } = {};
//         if (r < 0) newErrors.ropani = "Cannot be negative";
//         if (a < 0) newErrors.aana = "Cannot be negative";
//         if (p < 0) newErrors.paisa = "Cannot be negative";
//         if (d < 0) newErrors.dam = "Cannot be negative";
//         if (rate < 0) newErrors.rate = "Cannot be negative";
//         if (a > 15) newErrors.aana = "Aana ≤ 15";
//         if (p > 3) newErrors.paisa = "Paisa ≤ 3";
//         if (d > 3) newErrors.dam = "Daam ≤ 3";

//         setPlotErrors((pe) => ({
//           ...pe,
//           [row.id!]: newErrors,
//         }));

//         if (Object.keys(newErrors).length > 0) {
//           return { ...row, price: 0 };
//         }

//         const totalAana = r * AANA_TO_ROPANI + a + p / PAI_TO_AANA + d / (PAI_TO_AANA * DAAM_TO_PAI);
//         let price = 0;

//         if (row.rateUnit === "Per Aana") {
//           price = totalAana * rate;
//         } else {
//           price = (totalAana / AANA_TO_ROPANI) * rate;
//         }

//         return {
//           ...row,
//           price: rate > 0 && (r > 0 || a > 0 || p > 0 || d > 0) ? Number(price.toFixed(2)) : 0,
//         };
//       })
//     );
//   }, []);

//   const totalInvestment = plots.reduce((sum, p) => {
//     const labkar = p.isLabkarPaidByBuyer ? p.labkar : 0;
//     return sum + p.price + p.rajaswo + p.legalFee + labkar;
//   }, 0);

//   const addPlotRow = () => {
//     const newRow: Kitta = {
//       id: Date.now(),
//       kitta_no: "",
//       location: "",
//       ropani: 0,
//       aana: 0,
//       paisa: 0,
//       dam: 0,
//       rate: 0,
//       rateUnit: "Per Aana",
//       price: 0,
//       isLumpSum: false,
//       rajaswo: 0,
//       legalFee: 0,
//       labkar: 0,
//       isLabkarPaidByBuyer: false,
//     };
//     setPlots((prev) => [...prev, newRow]);
//   };

//   const removePlotRow = (id: number) => {
//     if (plots.length === 1) {
//       alert("At least one plot is required.");
//       return;
//     }
//     setPlots((prev) => prev.filter((p) => p.id !== id));
//     setPlotErrors((prev) => {
//       const { [id]: _, ...rest } = prev;
//       return rest;
//     });
//   };

//   const toggleLumpSum = (id: number) => {
//     setPlots((prev) =>
//       prev.map((row) =>
//         row.id === id
//           ? { ...row, isLumpSum: !row.isLumpSum, price: !row.isLumpSum ? 0 : row.price }
//           : row
//       )
//     );
//   };

//   const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     const { name, value } = e.target;
//     setForm((prev) => ({ ...prev, [name]: value }));
//     setErrors((prev) => ({ ...prev, [name]: "" }));
//   };

//   const handlePlotChange = (
//     id: number,
//     field: keyof Kitta,
//     value: string | number | "Per Aana" | "Per Ropani" | boolean
//   ) => {
//     setPlots((prev) =>
//       prev.map((row) =>
//         row.id === id
//           ? {
//               ...row,
//               [field]: value,
//               ...(field === "isLabkarPaidByBuyer" && !value ? { labkar: 0 } : {}),
//             }
//           : row
//       )
//     );
//     setPlotErrors((prev) => ({
//       ...prev,
//       [id]: { ...(prev[id] || {}), [field]: "" },
//     }));
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setErrors({});
//     setPlotErrors({});

//     // Validation
//     const newErrors: { [key: string]: string } = {};
//     const required = ["bainaDate", "buyer", "seller", "project"];
//     required.forEach((f) => {
//       if (!form[f as keyof typeof form]) {
//         newErrors[f] = `${f.charAt(0).toUpperCase() + f.slice(1)} is required`;
//       }
//     });

//     if (form.project === "Add New Project" && !form.customProject.trim()) {
//       newErrors.customProject = "Enter project name";
//     }

//     const newPlotErrors: { [rowId: string]: { [field: string]: string } } = {};
//     for (const row of plots) {
//       if (!row.kitta_no) newPlotErrors[row.id!] = { ...newPlotErrors[row.id!], kitta_no: "Required" };
//       if (!row.location) newPlotErrors[row.id!] = { ...newPlotErrors[row.id!], location: "Required" };

//       if (row.isLumpSum) {
//         if (!row.price) newPlotErrors[row.id!] = { ...newPlotErrors[row.id!], price: "Enter lump-sum price" };
//       } else {
//         if (!row.ropani && !row.aana && !row.paisa && !row.dam)
//           newPlotErrors[row.id!] = { ...newPlotErrors[row.id!], ropani: "Area required" };
//         if (!row.rate) newPlotErrors[row.id!] = { ...newPlotErrors[row.id!], rate: "Rate required" };
//       }
//     }

//     if (Object.keys(newErrors).length > 0 || Object.keys(newPlotErrors).length > 0) {
//       setErrors(newErrors);
//       setPlotErrors(newPlotErrors);
//       return;
//     }

//     setLoading(true);

//     const finalProjectName = form.project === "Add New Project" ? form.customProject.trim() : form.project;

//     const payload = {
//       bainaDate: form.bainaDate,
//       buyer: form.buyer,
//       seller: form.seller,
//       project: finalProjectName,
//       remarks: form.remarks,
//       kittas: plots.map((p) => ({
//         kitta_no: p.kitta_no,
//         location: p.location,
//         ropani: Number(p.ropani),
//         aana: Number(p.aana),
//         paisa: Number(p.paisa),
//         dam: Number(p.dam),
//         rate: Number(p.rate),
//         rateUnit: p.rateUnit,
//         price: Number(p.price),
//         isLumpSum: p.isLumpSum,
//         rajaswo: Number(p.rajaswo) || 0,
//         legalFee: Number(p.legalFee) || 0,
//         labkar: p.isLabkarPaidByBuyer ? Number(p.labkar) || 0 : 0,
//         isLabkarPaidByBuyer: p.isLabkarPaidByBuyer,
//       })),
//     };

//     try {
//       if (initialData) {
//         await fetch(`${API_URL}/purchases/${initialData.id}`, {
//           method: "PUT",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(payload),
//         });
//       } else {
//         await fetch(`${API_URL}/purchases`, {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(payload),
//         });
//       }
//       onSubmit();
//     } catch (err) {
//       alert("Failed to save. Please try again.");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-slate-50 p-8">
//       <div className="max-w-5xl mx-auto bg-white p-6 rounded-2xl shadow-sm">
//         <h1 className="text-2xl font-semibold mb-6">
//           {initialData ? "Edit Purchase Record" : "New Purchase Record"}
//         </h1>

//         <form className="space-y-6" onSubmit={handleSubmit}>
//           {/* PROJECT */}
//           <div>
//             <label className="text-sm font-medium text-slate-600">Project</label>
//             <select
//               name="project"
//               value={form.project}
//               onChange={handleChange}
//               className="border rounded-md px-3 py-2 w-full mt-1"
//             >
//               <option value="" disabled>
//                 Select Project
//               </option>
//               {projects.map((p) => (
//                 <option key={p.id} value={p.name}>
//                   {p.name}
//                 </option>
//               ))}
//               <option value="Add New Project">Add New Project</option>
//             </select>
//             {errors.project && <p className="text-red-600 text-xs mt-1">{errors.project}</p>}
//             {form.project === "Add New Project" && (
//               <input
//                 name="customProject"
//                 placeholder="New Project Name"
//                 value={form.customProject}
//                 onChange={handleChange}
//                 className="border rounded-md px-3 py-2 w-full mt-2"
//               />
//             )}
//             {errors.customProject && <p className="text-red-600 text-xs mt-1">{errors.customProject}</p>}
//           </div>

//           {/* BUYER / SELLER / DATE */}
//           <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
//             <div>
//               <label className="text-sm font-medium text-slate-600">Buyer</label>
//               <input
//                 name="buyer"
//                 value={form.buyer}
//                 onChange={handleChange}
//                 className="border rounded-md px-3 py-2 w-full mt-1"
//                 placeholder="Buyer Name"
//               />
//               {errors.buyer && <p className="text-red-600 text-xs mt-1">{errors.buyer}</p>}
//             </div>
//             <div>
//               <label className="text-sm font-medium text-slate-600">Seller</label>
//               <input
//                 name="seller"
//                 value={form.seller}
//                 onChange={handleChange}
//                 className="border rounded-md px-3 py-2 w-full mt-1"
//                 placeholder="Seller Name"
//               />
//               {errors.seller && <p className="text-red-600 text-xs mt-1">{errors.seller}</p>}
//             </div>
//             <div>
//               <label className="text-sm font-medium text-slate-600">Baina Date</label>
//               <input
//                 type="date"
//                 name="bainaDate"
//                 value={form.bainaDate}
//                 onChange={handleChange}
//                 className="border rounded-md px-3 py-2 w-full mt-1"
//               />
//               {errors.bainaDate && <p className="text-red-600 text-xs mt-1">{errors.bainaDate}</p>}
//             </div>
//           </div>

//           {/* PLOTS */}
//           <div className="space-y-4">
//             <div className="flex justify-between items-center">
//               <h2 className="text-lg font-medium text-slate-700">Plots (Kitta)</h2>
//               <button
//                 type="button"
//                 onClick={addPlotRow}
//                 className="text-emerald-600 hover:text-emerald-700 text-sm font-medium"
//               >
//                 + Add
//               </button>
//             </div>

//             {plots.map((row, idx) => (
//               <div key={row.id} className="border rounded-lg p-4 bg-gray-50 space-y-4">
//                 <div className="flex justify-between items-center">
//                   <span className="text-sm font-medium text-slate-600">{idx + 1}.</span>
//                   {plots.length > 1 && (
//                     <button
//                       type="button"
//                       onClick={() => removePlotRow(row.id!)}
//                       className="text-red-600 hover:text-red-700 text-sm"
//                     >
//                       Remove
//                     </button>
//                   )}
//                 </div>

//                 {/* Kitta & Location */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                   <div>
//                     <label className="text-xs text-slate-600">Kitta No.</label>
//                     <input
//                       value={row.kitta_no}
//                       onChange={(e) => handlePlotChange(row.id!, "kitta_no", e.target.value)}
//                       className="border rounded-md px-2 py-1 w-full text-sm mt-1"
//                       placeholder="Kitta No."
//                     />
//                     {plotErrors[row.id!]?.kitta_no && (
//                       <p className="text-red-600 text-xs">{plotErrors[row.id!].kitta_no}</p>
//                     )}
//                   </div>
//                   <div>
//                     <label className="text-xs text-slate-600">Location</label>
//                     <input
//                       value={row.location}
//                       onChange={(e) => handlePlotChange(row.id!, "location", e.target.value)}
//                       className="border rounded-md px-2 py-1 w-full text-sm mt-1"
//                       placeholder="Location"
//                     />
//                     {plotErrors[row.id!]?.location && (
//                       <p className="text-red-600 text-xs">{plotErrors[row.id!].location}</p>
//                     )}
//                   </div>
//                 </div>

//                 {/* Area (R A P D) */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
//                   {(["ropani", "aana", "paisa", "dam"] as const).map((k) => (
//                     <div key={k}>
//                       <label className="text-xs text-slate-600">{k.charAt(0).toUpperCase() + k.slice(1)}</label>
//                       <input
//                         type="number"
//                         step="1"
//                         value={row[k]}
//                         onChange={(e) => handlePlotChange(row.id!, k, Number(e.target.value))}
//                         className="border rounded-md px-2 py-1 w-full text-sm mt-1"
//                         placeholder={k.charAt(0).toUpperCase()}
//                         max={k === "aana" ? 15 : k === "paisa" || k === "dam" ? 3 : undefined}
//                         disabled={row.isLumpSum}
//                       />
//                       {plotErrors[row.id!]?.[k] && (
//                         <p className="text-red-600 text-xs">{plotErrors[row.id!][k]}</p>
//                       )}
//                     </div>
//                   ))}
//                 </div>

//                 {/* Lump Sum + Rate / Price */}
//                 <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
//                   <div className="flex items-center space-x-2">
//                     <input
//                       type="checkbox"
//                       checked={row.isLumpSum}
//                       onChange={() => toggleLumpSum(row.id!)}
//                       className="h-4 w-4 text-emerald-600"
//                     />
//                     <label className="text-xs text-slate-600">Lump Sum</label>
//                   </div>

//                   {!row.isLumpSum && (
//                     <>
//                       <div>
//                         <label className="text-xs text-slate-600">Rate</label>
//                         <div className="flex gap-1 mt-1">
//                           <input
//                             type="number"
//                             value={row.rate}
//                             onChange={(e) => handlePlotChange(row.id!, "rate", Number(e.target.value))}
//                             className="border rounded-md px-2 py-1 w-full text-sm"
//                             placeholder="Rate"
//                           />
//                           <select
//                             value={row.rateUnit}
//                             onChange={(e) =>
//                               handlePlotChange(row.id!, "rateUnit", e.target.value as "Per Aana" | "Per Ropani")
//                             }
//                             className="border rounded-md px-2 py-1 text-sm"
//                           >
//                             <option value="Per Aana">/Aana</option>
//                             <option value="Per Ropani">/Ropani</option>
//                           </select>
//                         </div>
//                         {plotErrors[row.id!]?.rate && (
//                           <p className="text-red-600 text-xs">{plotErrors[row.id!].rate}</p>
//                         )}
//                       </div>

//                       <div>
//                         <label className="text-xs text-slate-600">Price</label>
//                         <input
//                           type="text"
//                           value={row.price.toFixed(2)}
//                           readOnly
//                           className="border rounded-md px-2 py-1 w-full text-sm mt-1 bg-gray-100"
//                         />
//                       </div>
//                     </>
//                   )}

//                   {row.isLumpSum && (
//                     <div className="col-span-2">
//                       <label className="text-xs text-slate-600">Lump Sum Price</label>
//                       <input
//                         type="number"
//                         value={row.price}
//                         onChange={(e) => handlePlotChange(row.id!, "price", Number(e.target.value))}
//                         className="border rounded-md px-2 py-1 w-full text-sm mt-1"
//                         placeholder="Total Price"
//                       />
//                       {plotErrors[row.id!]?.price && (
//                         <p className="text-red-600 text-xs">{plotErrors[row.id!].price}</p>
//                       )}
//                     </div>
//                   )}
//                 </div>

//                 {/* EXPENSES */}
//                 <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
//                   <div>
//                     <label className="text-xs text-slate-600">Rajaswo</label>
//                     <input
//                       type="number"
//                       value={row.rajaswo}
//                       onChange={(e) => handlePlotChange(row.id!, "rajaswo", Number(e.target.value))}
//                       className="border rounded-md px-2 py-1 w-full text-sm mt-1"
//                     />
//                   </div>
//                   <div>
//                     <label className="text-xs text-slate-600">Legal Fee</label>
//                     <input
//                       type="number"
//                       value={row.legalFee}
//                       onChange={(e) => handlePlotChange(row.id!, "legalFee", Number(e.target.value))}
//                       className="border rounded-md px-2 py-1 w-full text-sm mt-1"
//                     />
//                   </div>
//                   <div>
//                     <label className="text-xs text-slate-600 flex items-center gap-2">
//                       <input
//                         type="checkbox"
//                         checked={row.isLabkarPaidByBuyer}
//                         onChange={(e) =>
//                           handlePlotChange(row.id!, "isLabkarPaidByBuyer", e.target.checked)
//                         }
//                         className="h-4 w-4 text-emerald-600"
//                       />
//                       Labkar (Buyer Paid)
//                     </label>
//                     {row.isLabkarPaidByBuyer && (
//                       <input
//                         type="number"
//                         value={row.labkar}
//                         onChange={(e) => handlePlotChange(row.id!, "labkar", Number(e.target.value))}
//                         className="border rounded-md px-2 py-1 w-full text-sm mt-1"
//                       />
//                     )}
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* REMARKS */}
//           <div>
//             <label className="text-sm text-slate-600">Remarks</label>
//             <textarea
//               name="remarks"
//               value={form.remarks}
//               onChange={handleChange}
//               className="border rounded-md px-3 py-2 w-full mt-1"
//               rows={2}
//             />
//           </div>

//           {/* TOTAL */}
//           <div className="text-right mt-4">
//             <p className="text-slate-700 font-semibold">
//               Total Investment:{" "}
//               <span className="text-emerald-600">NPR {totalInvestment.toFixed(2)}</span>
//             </p>
//           </div>

//           {/* SUBMIT */}
//           <div className="text-right">
//             <button
//               type="submit"
//               disabled={loading}
//               className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg disabled:opacity-50"
//             >
//               {loading ? "Saving..." : initialData ? "Update Record" : "Save Record"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }



"use client";

import React, { useState, useEffect, ChangeEvent } from "react";

// src/types/index.ts
export interface Kitta {
  id?: number;
  kitta_no: string;
  location: string;
  ropani: number;
  aana: number;
  paisa: number;
  dam: number;
  rate: number;
  rateUnit: "Per Aana" | "Per Ropani";
  price: number;
  isLumpSum: boolean;
  rajaswo: number;
  legalFee: number;
  labkar: number;
  isLabkarPaidByBuyer: boolean;
}

export interface Purchase {
  id: number;
  bainaDate: string;
  passedDate?: string | null;
  buyer: string;
  seller: string;
  project: { id: number; name: string } | string;
  remarks?: string;
  totalPrice: number;
  totalInvestment: number;
  kittas: Kitta[];
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3002";

const DAAM_TO_PAI = 4;
const PAI_TO_AANA = 4;
const AANA_TO_ROPANI = 16;

interface Project {
  id: number;
  name: string;
}

interface Props {
  initialData?: Purchase;
  onSubmit: () => void;
}

export default function PurchaseForm({ initialData, onSubmit }: Props) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [plotErrors, setPlotErrors] = useState<{ [rowId: string]: { [field: string]: string } }>({});

  const [form, setForm] = useState({
    bainaDate: initialData?.bainaDate || "",
    buyer: initialData?.buyer || "",
    seller: initialData?.seller || "",
    project: typeof initialData?.project === "string" ? initialData.project : initialData?.project?.name || "",
    customProject: "",
    remarks: initialData?.remarks || "",
  });

  const [plots, setPlots] = useState<Kitta[]>(
    initialData?.kittas.length
      ? initialData.kittas.map((k) => ({
          ...k,
          id: k.id || Date.now(),
          rateUnit: k.rateUnit || "Per Aana",
          isLumpSum: k.isLumpSum || false,
          isLabkarPaidByBuyer: k.labkar > 0,
        }))
      : [
          {
            id: Date.now(),
            kitta_no: "",
            location: "",
            ropani: 0,
            aana: 0,
            paisa: 0,
            dam: 0,
            rate: 0,
            rateUnit: "Per Aana",
            price: 0,
            isLumpSum: false,
            rajaswo: 0,
            legalFee: 0,
            labkar: 0,
            isLabkarPaidByBuyer: false,
          },
        ]
  );

  // Fetch projects
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch(`${API_URL}/project`);
        const data = await res.json();
        setProjects(data.data || data);
      } catch (err) {
        console.error("Failed to load projects", err);
      }
    };
    fetchProjects();
  }, []);

  // --- Price calculation ---
  const calculatePlotPrice = (row: Kitta) => {
    if (row.isLumpSum) return row.price || 0;

    const totalAana =
      (row.ropani || 0) * AANA_TO_ROPANI +
      (row.aana || 0) +
      (row.paisa || 0) / PAI_TO_AANA +
      (row.dam || 0) / (PAI_TO_AANA * DAAM_TO_PAI);

    if (row.rateUnit === "Per Aana") {
      return totalAana * (row.rate || 0);
    } else {
      return (totalAana / AANA_TO_ROPANI) * (row.rate || 0);
    }
  };

  const totalInvestment = plots.reduce((sum, p) => {
    const labkar = p.isLabkarPaidByBuyer ? p.labkar : 0;
    return sum + calculatePlotPrice(p) + p.rajaswo + p.legalFee + labkar;
  }, 0);

  const addPlotRow = () => {
    const newRow: Kitta = {
      id: Date.now(),
      kitta_no: "",
      location: "",
      ropani: 0,
      aana: 0,
      paisa: 0,
      dam: 0,
      rate: 0,
      rateUnit: "Per Aana",
      price: 0,
      isLumpSum: false,
      rajaswo: 0,
      legalFee: 0,
      labkar: 0,
      isLabkarPaidByBuyer: false,
    };
    setPlots((prev) => [...prev, newRow]);
  };

  const removePlotRow = (id: number) => {
    if (plots.length === 1) {
      alert("At least one plot is required.");
      return;
    }
    setPlots((prev) => prev.filter((p) => p.id !== id));
    setPlotErrors((prev) => {
      const { [id]: _, ...rest } = prev;
      return rest;
    });
  };

  const toggleLumpSum = (id: number) => {
    setPlots((prev) =>
      prev.map((row) =>
        row.id === id
          ? { ...row, isLumpSum: !row.isLumpSum, price: !row.isLumpSum ? 0 : row.price }
          : row
      )
    );
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handlePlotChange = (
    id: number,
    field: keyof Kitta,
    value: string | number | "Per Aana" | "Per Ropani" | boolean
  ) => {
    setPlots((prev) =>
      prev.map((row) =>
        row.id === id
          ? {
              ...row,
              [field]: value,
              ...(field === "isLabkarPaidByBuyer" && !value ? { labkar: 0 } : {}),
            }
          : row
      )
    );
    setPlotErrors((prev) => ({
      ...prev,
      [id]: { ...(prev[id] || {}), [field]: "" },
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setPlotErrors({});

    const newErrors: { [key: string]: string } = {};
    const required = ["bainaDate", "buyer", "seller", "project"];
    required.forEach((f) => {
      if (!form[f as keyof typeof form]) {
        newErrors[f] = `${f.charAt(0).toUpperCase() + f.slice(1)} is required`;
      }
    });

    if (form.project === "Add New Project" && !form.customProject.trim()) {
      newErrors.customProject = "Enter project name";
    }

    const newPlotErrors: { [rowId: string]: { [field: string]: string } } = {};
    for (const row of plots) {
      if (!row.kitta_no) newPlotErrors[row.id!] = { ...newPlotErrors[row.id!], kitta_no: "Required" };
      if (!row.location) newPlotErrors[row.id!] = { ...newPlotErrors[row.id!], location: "Required" };

      if (row.isLumpSum) {
        if (!row.price) newPlotErrors[row.id!] = { ...newPlotErrors[row.id!], price: "Enter lump-sum price" };
      } else {
        if (!row.ropani && !row.aana && !row.paisa && !row.dam)
          newPlotErrors[row.id!] = { ...newPlotErrors[row.id!], ropani: "Area required" };
        if (!row.rate) newPlotErrors[row.id!] = { ...newPlotErrors[row.id!], rate: "Rate required" };
      }
    }

    if (Object.keys(newErrors).length > 0 || Object.keys(newPlotErrors).length > 0) {
      setErrors(newErrors);
      setPlotErrors(newPlotErrors);
      return;
    }

    setLoading(true);

    const finalProjectName = form.project === "Add New Project" ? form.customProject.trim() : form.project;

    const payload: any = {
      bainaDate: form.bainaDate,
      passedDate: null, // nullable
      buyer: form.buyer,
      seller: form.seller,
      project: finalProjectName,
      remarks: form.remarks,
      kittas: plots.map((p) => ({
        kitta_no: p.kitta_no,
        location: p.location,
        ropani: Number(p.ropani),
        aana: Number(p.aana),
        paisa: Number(p.paisa),
        dam: Number(p.dam),
        rate: Number(p.rate),
        rateUnit: p.rateUnit,
        price: calculatePlotPrice(p),
        isLumpSum: p.isLumpSum,
        rajaswo: Number(p.rajaswo) || 0,
        legalFee: Number(p.legalFee) || 0,
        labkar: p.isLabkarPaidByBuyer ? Number(p.labkar) || 0 : 0,
        isLabkarPaidByBuyer: p.isLabkarPaidByBuyer,
      })),
    };

    try {
      if (initialData) {
        await fetch(`${API_URL}/purchases/${initialData.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        await fetch(`${API_URL}/purchases`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }
      onSubmit();
    } catch (err) {
      alert("Failed to save. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-2xl shadow-sm">
        <h1 className="text-2xl font-semibold mb-6">
          {initialData ? "Edit Purchase Record" : "New Purchase Record"}
        </h1>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* PROJECT */}
          <div>
            <label className="text-sm font-medium text-slate-600">Project</label>
            <select
              name="project"
              value={form.project}
              onChange={handleChange}
              className="border rounded-md px-3 py-2 w-full mt-1"
            >
              <option value="" disabled>
                Select Project
              </option>
              {projects.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name}
                </option>
              ))}
              <option value="Add New Project">Add New Project</option>
            </select>
            {errors.project && <p className="text-red-600 text-xs mt-1">{errors.project}</p>}
            {form.project === "Add New Project" && (
              <input
                name="customProject"
                placeholder="New Project Name"
                value={form.customProject}
                onChange={handleChange}
                className="border rounded-md px-3 py-2 w-full mt-2"
              />
            )}
            {errors.customProject && <p className="text-red-600 text-xs mt-1">{errors.customProject}</p>}
          </div>

          {/* BUYER / SELLER / DATE */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-sm font-medium text-slate-600">Buyer</label>
              <input
                name="buyer"
                value={form.buyer}
                onChange={handleChange}
                className="border rounded-md px-3 py-2 w-full mt-1"
                placeholder="Buyer Name"
              />
              {errors.buyer && <p className="text-red-600 text-xs mt-1">{errors.buyer}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600">Seller</label>
              <input
                name="seller"
                value={form.seller}
                onChange={handleChange}
                className="border rounded-md px-3 py-2 w-full mt-1"
                placeholder="Seller Name"
              />
              {errors.seller && <p className="text-red-600 text-xs mt-1">{errors.seller}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600">Baina Date</label>
              <input
                type="date"
                name="bainaDate"
                value={form.bainaDate}
                onChange={handleChange}
                className="border rounded-md px-3 py-2 w-full mt-1"
              />
              {errors.bainaDate && <p className="text-red-600 text-xs mt-1">{errors.bainaDate}</p>}
            </div>
          </div>

          {/* PLOTS */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-medium text-slate-700">Plots (Kitta)</h2>
              <button
                type="button"
                onClick={addPlotRow}
                className="text-emerald-600 hover:text-emerald-700 text-sm font-medium"
              >
                + Add
              </button>
            </div>

            {plots.map((row, idx) => (
              <div key={row.id} className="border rounded-lg p-4 bg-gray-50 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-slate-600">{idx + 1}.</span>
                  {plots.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removePlotRow(row.id!)}
                      className="text-red-600 hover:text-red-700 text-sm"
                    >
                      Remove
                    </button>
                  )}
                </div>

                {/* Kitta & Location */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-slate-600">Kitta No.</label>
                    <input
                      value={row.kitta_no}
                      onChange={(e) => handlePlotChange(row.id!, "kitta_no", e.target.value)}
                      className="border rounded-md px-2 py-1 w-full text-sm mt-1"
                      placeholder="Kitta No."
                    />
                    {plotErrors[row.id!]?.kitta_no && (
                      <p className="text-red-600 text-xs">{plotErrors[row.id!].kitta_no}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs text-slate-600">Location</label>
                    <input
                      value={row.location}
                      onChange={(e) => handlePlotChange(row.id!, "location", e.target.value)}
                      className="border rounded-md px-2 py-1 w-full text-sm mt-1"
                      placeholder="Location"
                    />
                    {plotErrors[row.id!]?.location && (
                      <p className="text-red-600 text-xs">{plotErrors[row.id!].location}</p>
                    )}
                  </div>
                </div>

                {/* Area (R A P D) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {(["ropani", "aana", "paisa", "dam"] as const).map((k) => (
                    <div key={k}>
                      <label className="text-xs text-slate-600">{k.charAt(0).toUpperCase() + k.slice(1)}</label>
                      <input
                        type="number"
                        step="1"
                        value={row[k]}
                        onChange={(e) => handlePlotChange(row.id!, k, Number(e.target.value))}
                        className="border rounded-md px-2 py-1 w-full text-sm mt-1"
                        placeholder={k.charAt(0).toUpperCase()}
                        max={k === "aana" ? 15 : k === "paisa" || k === "dam" ? 3 : undefined}
                        disabled={row.isLumpSum}
                      />
                      {plotErrors[row.id!]?.[k] && (
                        <p className="text-red-600 text-xs">{plotErrors[row.id!][k]}</p>
                      )}
                    </div>
                  ))}
                </div>

                {/* Lump Sum + Rate / Price */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={row.isLumpSum}
                      onChange={() => toggleLumpSum(row.id!)}
                      className="h-4 w-4 text-emerald-600"
                    />
                    <label className="text-xs text-slate-600">Lump Sum</label>
                  </div>

                  {!row.isLumpSum && (
                    <>
                      <div>
                        <label className="text-xs text-slate-600">Rate</label>
                        <div className="flex gap-1 mt-1">
                          <input
                            type="number"
                            value={row.rate}
                            onChange={(e) => handlePlotChange(row.id!, "rate", Number(e.target.value))}
                            className="border rounded-md px-2 py-1 w-full text-sm"
                            placeholder="Rate"
                          />
                          <select
                            value={row.rateUnit}
                            onChange={(e) =>
                              handlePlotChange(row.id!, "rateUnit", e.target.value as "Per Aana" | "Per Ropani")
                            }
                            className="border rounded-md px-2 py-1 text-sm"
                          >
                            <option value="Per Aana">/Aana</option>
                            <option value="Per Ropani">/Ropani</option>
                          </select>
                        </div>
                        {plotErrors[row.id!]?.rate && (
                          <p className="text-red-600 text-xs">{plotErrors[row.id!].rate}</p>
                        )}
                      </div>

                      <div>
                        <label className="text-xs text-slate-600">Price</label>
                        <input
                          type="text"
                          value={row.price.toFixed(2)}
                          readOnly
                          className="border rounded-md px-2 py-1 w-full text-sm mt-1 bg-gray-100"
                        />
                      </div>
                    </>
                  )}

                  {row.isLumpSum && (
                    <div className="col-span-2">
                      <label className="text-xs text-slate-600">Lump Sum Price</label>
                      <input
                        type="number"
                        value={row.price}
                        onChange={(e) => handlePlotChange(row.id!, "price", Number(e.target.value))}
                        className="border rounded-md px-2 py-1 w-full text-sm mt-1"
                        placeholder="Total Price"
                      />
                      {plotErrors[row.id!]?.price && (
                        <p className="text-red-600 text-xs">{plotErrors[row.id!].price}</p>
                      )}
                    </div>
                  )}
                </div>

                {/* EXPENSES */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                  <div>
                    <label className="text-xs text-slate-600">Rajaswo</label>
                    <input
                      type="number"
                      value={row.rajaswo}
                      onChange={(e) => handlePlotChange(row.id!, "rajaswo", Number(e.target.value))}
                      className="border rounded-md px-2 py-1 w-full text-sm mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-600">Legal Fee</label>
                    <input
                      type="number"
                      value={row.legalFee}
                      onChange={(e) => handlePlotChange(row.id!, "legalFee", Number(e.target.value))}
                      className="border rounded-md px-2 py-1 w-full text-sm mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-600 flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={row.isLabkarPaidByBuyer}
                        onChange={(e) =>
                          handlePlotChange(row.id!, "isLabkarPaidByBuyer", e.target.checked)
                        }
                        className="h-4 w-4 text-emerald-600"
                      />
                      Labkar (Buyer Paid)
                    </label>
                    {row.isLabkarPaidByBuyer && (
                      <input
                        type="number"
                        value={row.labkar}
                        onChange={(e) => handlePlotChange(row.id!, "labkar", Number(e.target.value))}
                        className="border rounded-md px-2 py-1 w-full text-sm mt-1"
                      />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* REMARKS */}
          <div>
            <label className="text-sm text-slate-600">Remarks</label>
            <textarea
              name="remarks"
              value={form.remarks}
              onChange={handleChange}
              className="border rounded-md px-3 py-2 w-full mt-1"
              rows={2}
            />
          </div>

          {/* TOTAL */}
          <div className="text-right mt-4">
            <p className="text-slate-700 font-semibold">
              Total Investment:{" "}
              <span className="text-emerald-600">NPR {totalInvestment.toFixed(2)}</span>
            </p>
          </div>

          {/* SUBMIT */}
          <div className="text-right">
            <button
              type="submit"
              disabled={loading}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg disabled:opacity-50"
            >
              {loading ? "Saving..." : initialData ? "Update Record" : "Save Record"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
