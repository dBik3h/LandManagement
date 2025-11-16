import React from 'react'

function page() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
<div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow-sm">
<h1 className="text-2xl font-semibold mb-4">New Sales Record</h1>
<form className="space-y-4">
<input placeholder="Buyer Name" className="border rounded-md px-3 py-2 w-full" />
<input placeholder="Plot No." className="border rounded-md px-3 py-2 w-full" />
<input placeholder="Location / Address" className="border rounded-md px-3 py-2 w-full" />
<div className="grid grid-cols-4 gap-2">
<input placeholder="Ropani" className="border rounded-md px-3 py-2" />
<input placeholder="Aana" className="border rounded-md px-3 py-2" />
<input placeholder="Paisa" className="border rounded-md px-3 py-2" />
<input placeholder="Dam" className="border rounded-md px-3 py-2" />
</div>
<input placeholder="Sales Price (NPR)" className="border rounded-md px-3 py-2 w-full" />
<input placeholder="Legal / Transfer Fees (NPR)" className="border rounded-md px-3 py-2 w-full" />
<textarea placeholder="Remarks" className="border rounded-md px-3 py-2 w-full" />
<button className="w-full bg-amber-600 text-white py-2 rounded-md hover:bg-amber-700">Save Sale</button>
</form>
</div>
</div>
  )
}

export default page