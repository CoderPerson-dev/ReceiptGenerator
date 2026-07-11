"use client";
import Image from "next/image";
import ReceiptForm from "./ReceiptForm.js";
import { useState, useRef } from "react";
import page from "./page.js";
import ReceiptPreview from "./ReceiptPreview.js";
import { toPng } from "html-to-image";
import jsPDF from "jspdf";

export default function Home() {
  const [receiptData, setReceiptData] = useState({
    companyName: "Company Name",
    companyAddress: "123 Main Street, Main City, WY 12345",
    companyPhone: "(123) 456 7890",
    companyEmail: "exampleemail@gmail.com",
    customerName: "John Doe",
    customerAddress: "123 Main Street, Main City, WY 12345",
    invoiceNumber: "INV-1234-123",
    date: new Date().toISOString().split("T")[0],
    items: [
      {
        id: "1",
        description: "Web Development Services",
        quantity: 1,
        price: 1500,
      },
      { id: "2", description: "Hosting Setup", quantity: 1, price: 200 },
    ],
    // taxRate: 8.25,
    // discount: 50,
    // notes: "Thank you for your business!",
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);
  const handleDownloadPDF = async () => {
    const element = previewRef.current;
    if (!element) return;

    setIsGenerating(true);
    try {
      const imgData = await toPng(element, { pixelRatio: 2 });

      const { width: elementWidth, height: elementHeight } =
        element.getBoundingClientRect();

      if (!elementWidth || !elementHeight) {
        throw new Error("Preview element has no measurable size.");
      }

      const pdfWidth = 210; // A4 width in mm
      const pdfHeight = (elementHeight * pdfWidth) / elementWidth;

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: [pdfWidth, Math.max(297, pdfHeight)], // A4 height is 297mm, not 347
      });

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Receipt-${receiptData.invoiceNumber}.pdf`);
    } catch (error) {
      console.error("Failed to generate PDF", error);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-gray-800 text-zinc-900 font-sans p-4 sm:p-8">
      <div className="z-10 py-4 max-w-7xl mx-auto background-blur-sm space-y-8">
        <header className=" space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Receipt Generator
          </h1>
          <p className="text-base text-zinc-500 dark:text-zinc-100 pb-4">
            Fill in the details below to generate and download a professional
            receipt.
          </p>
        </header>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="bg-white p-6 sm:p-8 border border-zinc-200 shadow-sm rounded-sm">
          <ReceiptForm data={receiptData} setData={setReceiptData} />
          <div className="mt-8 pt-6 border-t border-zinc-200">
            <button
              onClick={handleDownloadPDF}
              disabled={isGenerating}
              className="w-full bg-zinc-900 text-white px-8 py-3.5 font-medium rounded-sm hover:bg-zinc-800 transition-colors disabled:opacity-70 flex items-center justify-center gap-2"
            >
              {isGenerating ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Generating PDF...
                </>
              ) : (
                <>
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                  </svg>
                  Download PDF
                </>
              )}
            </button>
          </div>
        </div>

        <div className="sticky top-8 bg-white border border-zinc-200 shadow-sm rounded-sm overflow-hidden">
          <div className="bg-zinc-100 p-4 sm:p-6 border-b border-zinc-200">
            <h2 className="text-sm font-semibold text-zinc-600 uppercase tracking-wider">
              Live Preview
            </h2>
          </div>
          <div className="overflow-auto max-h-[75vh] p-4 sm:p-8 bg-zinc-50 flex justify-center">
            <div
              ref={previewRef}
              className="w-full max-w-[210mm] shrink-0 bg-white shadow-sm ring-1 ring-zinc-200"
            >
              <ReceiptPreview data={receiptData} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
