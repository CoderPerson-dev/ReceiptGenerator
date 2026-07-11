import React from "react";

export default function ReceiptPreview({ data }) {
  const subtotal = data.items.reduce(
    (acc, item) => acc + item.quantity * item.price,
    0,
  );
  const tax = subtotal * (Number(data.taxRate) / 100);
  const total = subtotal;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  return (
    <div
      className="w-full max-w-3xl mx-auto p-10 bg-white text-black font-sans box-border"
      style={{ minHeight: "1056px" }}
    >
      <div className="flex justify-between items-start border-b-2 border-zinc-100 pb-8 mb-8">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 mb-2">
            INVOICE
          </h1>
          <p className="text-zinc-500 text-sm font-medium">
            #{data.invoiceNumber}
          </p>
        </div>
        <div className="text-right space-y-1">
          <h2 className="text-xl font-bold text-zinc-800">
            {data.companyName}
          </h2>
          <p className="text-sm text-zinc-600 whitespace-pre-line leading-relaxed">
            {data.companyAddress}
          </p>
          <p className="text-sm text-zinc-600">{data.companyPhone}</p>
          <p className="text-sm text-zinc-600">{data.companyEmail}</p>
        </div>
      </div>

      <div className="flex justify-between items-start mb-10">
        <div className="space-y-1">
          <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">
            Bill To
          </p>
          <p className="text-lg font-semibold text-zinc-800">
            {data.customerName}
          </p>
          <p className="text-sm text-zinc-600 whitespace-pre-line leading-relaxed">
            {data.customerAddress}
          </p>
          {data.customerPhone && (
            <p className="text-sm text-zinc-600">{data.customerPhone}</p>
          )}
        </div>
        <div className="text-right space-y-1">
          <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">
            Invoice Date
          </p>
          <p className="text-base font-medium text-zinc-800">
            {new Date(data.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
      </div>

      <div className="mb-10">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-y-2 border-zinc-100 text-zinc-500 text-sm uppercase tracking-wider">
              <th className="py-4 font-semibold">Description</th>
              <th className="py-4 font-semibold text-center w-24">Qty</th>
              <th className="py-4 font-semibold text-right w-32">Price</th>
              <th className="py-4 font-semibold text-right w-32">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-50 text-zinc-800">
            {data.items.map((item, i) => (
              <tr key={item.id || i} className="group">
                <td className="py-4 text-sm font-medium">
                  {item.description || "Item description"}
                </td>
                <td className="py-4 text-sm text-center">{item.quantity}</td>
                <td className="py-4 text-sm text-right text-zinc-600">
                  {formatCurrency(item.price)}
                </td>
                <td className="py-4 text-sm text-right font-medium">
                  {formatCurrency(item.quantity * item.price)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end mb-12">
        <div className="w-72 space-y-3">
          <div className="flex justify-between text-sm text-zinc-600">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          {Number(data.taxRate) > 0 && (
            <div className="flex justify-between text-sm text-zinc-600">
              <span>Tax ({data.taxRate}%)</span>
              <span>{formatCurrency(tax)}</span>
            </div>
          )}
          {Number(data.discount) > 0 && (
            <div className="flex justify-between text-sm text-zinc-600">
              <span>Discount</span>
              <span className="text-red-500">
                -{formatCurrency(data.discount)}
              </span>
            </div>
          )}
          <div className="flex justify-between items-center text-xl font-bold text-zinc-900 border-t-2 border-zinc-100 pt-3 mt-3">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </div>
      </div>

      {data.notes && (
        <div className="mt-16 pt-8 border-t border-zinc-100">
          <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">
            Notes
          </p>
          <p className="text-sm text-zinc-600 whitespace-pre-line">
            {data.notes}
          </p>
        </div>
      )}
    </div>
  );
}
