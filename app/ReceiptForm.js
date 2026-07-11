
"use client";

const Input = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  className = "",
  ...props
}) => (
  <div className="space-y-1">
    <label className="block text-sm font-medium text-zinc-700">{label}</label>
    <input
      type={type}
      name={name}
      value={value ?? ""}
      onChange={onChange}
      className={`w-full px-3 py-2 bg-white border border-zinc-300 rounded-sm text-sm focus:ring-1 focus:ring-zinc-900 focus:border-zinc-900 transition-colors outline-none ${className}`}
      {...props}
    />
  </div>
);

const SectionTitle = ({ children }) => (
  <h3 className="text-lg font-bold text-zinc-900 border-b border-zinc-200 pb-2">
    {children}
  </h3>
);

const ItemRow = ({ item, index, onChange, onRemove }) => (
  <div className="flex flex-col sm:flex-row gap-3 items-start bg-zinc-50 p-3 border border-zinc-200 rounded-sm">
    <div className="w-full sm:flex-1">
      <Input
        label="Item Description"
        name="description"
        placeholder="e.g. Web Design"
        value={item.description}
        onChange={(e) => onChange(index, "description", e.target.value)}
      />
    </div>
    <div className="flex gap-3 w-full sm:w-auto">
      <div className="w-24">
        <Input
          label="Quantity"
          name="quantity"
          type="number"
          min="1"
          value={item.quantity}
          onChange={(e) => onChange(index, "quantity", Number(e.target.value))}
          className="text-center"
        />
      </div>
      <div className="flex-1 sm:w-32">
        <Input
          label="Price ($)"
          name="price"
          type="number"
          min="0"
          value={item.price}
          onChange={(e) => onChange(index, "price", Number(e.target.value))}
          className="text-right"
        />
      </div>
    </div>
    <div className="w-full sm:w-auto pt-5 flex justify-end">
      <button
        onClick={() => onRemove(index)}
        title="Remove item"
        className="p-2 text-zinc-500 hover:text-red-600 hover:bg-red-50 rounded-sm transition-colors border border-transparent hover:border-red-200"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
        <span className="sr-only">Remove</span>
      </button>
    </div>
  </div>
);

export default function ReceiptForm({ data, setData }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleItemChange = (index, field, value) => {
    setData((prev) => {
      const items = [...prev.items];
      items[index] = { ...items[index], [field]: value };
      return { ...prev, items };
    });
  };

  const addItem = () =>
    setData((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        { id: Date.now().toString(), description: "", quantity: 1, price: 0 },
      ],
    }));

  const removeItem = (index) =>
    setData((prev) => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index),
    }));

  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <SectionTitle>Receipt Details</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Invoice Number"
            name="invoiceNumber"
            value={data.invoiceNumber}
            onChange={handleChange}
          />
          <Input
            label="Date"
            name="date"
            type="date"
            value={data.date}
            onChange={handleChange}
          />
        </div>
      </section>

      <section className="space-y-4">
        <SectionTitle>Who is this from?</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Your Name or Company"
            name="companyName"
            value={data.companyName}
            onChange={handleChange}
          />
          <Input
            label="Address"
            name="companyAddress"
            value={data.companyAddress}
            onChange={handleChange}
          />
          <Input
            label="Email"
            name="companyEmail"
            type="email"
            value={data.companyEmail}
            onChange={handleChange}
          />
          <Input
            label="Phone"
            name="companyPhone"
            value={data.companyPhone}
            onChange={handleChange}
          />
        </div>
      </section>

      <section className="space-y-4">
        <SectionTitle>Who is this for?</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Their Name or Company"
            name="customerName"
            value={data.customerName}
            onChange={handleChange}
          />
          <Input
            label="Address"
            name="customerAddress"
            value={data.customerAddress}
            onChange={handleChange}
          />
          <Input
            label="Phone (Optional)"
            name="customerPhone"
            value={data.customerPhone}
            onChange={handleChange}
          />
        </div>
      </section>

      <section className="space-y-4">
        <SectionTitle>What are you charging for?</SectionTitle>
        <div className="space-y-3">
          {data.items.map((item, index) => (
            <ItemRow
              key={item.id}
              item={item}
              index={index}
              onChange={handleItemChange}
              onRemove={removeItem}
            />
          ))}
          <button
            onClick={addItem}
            className="w-full py-2.5 border border-zinc-300 bg-white rounded-sm text-sm font-medium text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900 transition-colors flex items-center justify-center gap-2"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
              />
            </svg>
            Add Another Item
          </button>
        </div>
      </section>
    </div>
  );
}