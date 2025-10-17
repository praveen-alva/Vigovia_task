import React from "react";

// Reusable Chevron Card for payment items
const ChevronSummaryCard = ({ label, value, subtext, isNetPayable = false }) => {
  const chevronStyle = {
    clipPath: "polygon(0% 0%, 90% 0%, 100% 50%, 90% 100%, 0% 100%)",
    height: "100%",
    minWidth: "130px",
  };

  return (
    <article
      className={`flex w-full h-16 rounded-xl overflow-hidden transition duration-300 cursor-pointer 
        ${isNetPayable
          ? "border-2 border-purple-600 shadow-xl hover:shadow-2xl"
          : "border border-purple-300 shadow-md hover:shadow-lg"
        }`}
    >
      {/* Chevron Label */}
      <div
        style={chevronStyle}
        className={`flex items-center justify-center text-sm font-semibold px-4 
          ${isNetPayable
            ? "bg-purple-700 text-white font-bold"
            : "bg-purple-100 text-gray-900"
          }`}
      >
        {label}
      </div>

      {/* Main Value */}
      <div className="flex-grow flex flex-col justify-center px-4">
        <p
          className={`${
            isNetPayable
              ? "text-lg font-extrabold text-purple-700"
              : "text-base font-bold text-gray-900"
          }`}
        >
          {value}
        </p>
        {subtext && <span className="text-xs text-gray-600">{subtext}</span>}
      </div>
    </article>
  );
};

// Installment Breakdown
const InstallmentSummary = () => {
  const installments = [
    { installment: "Installment 1", amount: "₹ 3,50,000", due: "Initial Payment" },
    { installment: "Installment 2", amount: "₹ 4,00,000", due: "Post Visa Approval" },
    { installment: "Installment 3", amount: "₹ 3,50,000", due: "20 Days Before Departure" },
  ];

  const columns = [
    { key: "installment", label: "Installment" },
    { key: "amount", label: "Amount" },
    { key: "due", label: "Due Date" },
  ];

  return (
    <section className="border border-blue-400 rounded-md p-6 mt-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Installment <span className="text-purple-600">Summary</span>
      </h2>

      <div className="grid grid-cols-3 gap-5 text-center text-sm">
        {columns.map((col) => (
          <div key={col.key} className="bg-purple-50 rounded-3xl overflow-hidden">
            <div className="bg-purple-900 text-white font-medium py-3 rounded-t-2xl">
              {col.label}
            </div>
            {installments.map((item, i) => (
              <div key={i} className="py-3 text-gray-800 border-t border-white">
                {item[col.key]}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

// Visa Details Component
const VisaDetails = () => {
  const visaData = [
    {
      visatype: "Tourist Visa",
      validity: "6 Months",
      processingdate: "10 Oct 2025",
    },
  ];

  return (
    <section className="w-full border border-blue-400 rounded-md p-6 mt-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Visa <span className="text-purple-600">Details</span>
      </h2>

      {visaData.map((item, index) => (
        <div
          key={index}
          className="flex justify-between text-sm font-medium text-gray-800"
        >
          <div className="flex flex-col items-start">
            <p className="text-purple-700 font-semibold">Visa Type:</p>
            <p>{item.visatype}</p>
          </div>
          <div className="flex flex-col items-start">
            <p className="text-purple-700 font-semibold">Validity:</p>
            <p>{item.validity}</p>
          </div>
          <div className="flex flex-col items-start">
            <p className="text-purple-700 font-semibold">Processing Date:</p>
            <p>{item.processingdate}</p>
          </div>
        </div>
      ))}
    </section>
  );
};

// Final Payment Summary
const PaymentSummary = ({ onDownload }) => {
  const paymentData = [
    { label: "Total Amount", value: "₹ 9,00,000", subtext: "(Inclusive Of GST)" },
    { label: "TCS", value: "Not Collected" },
    { label: "Net Payable", value: "₹ 9,00,000", isNetPayable: true },
  ];

  return (
    <section className="w-full p-0">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        Payment{" "}
        <span className="text-purple-600 underline underline-offset-4 decoration-2">
          Summary
        </span>
      </h2>

      {/* Payment Cards */}
      <div className="space-y-4 w-full">
        {paymentData.map((item, index) => (
          <ChevronSummaryCard
            key={index}
            label={item.label}
            value={item.value}
            subtext={item.subtext}
            isNetPayable={item.isNetPayable}
          />
        ))}
      </div>

      {/* Installments & Visa Info */}
      <InstallmentSummary />
      <VisaDetails />

      {/* Call to Action */}
      <div className="text-center p-6 font-sans rounded-xl">
        <h1 className="text-purple-900 text-3xl font-extrabold tracking-widest">
          PLAN.PACK.GO
        </h1>
        <button
          onClick={onDownload}
          className="mt-4 px-6 py-2 bg-purple-900 text-white font-semibold rounded-lg hover:bg-purple-800 transition"
        >
          Book Now
        </button>
      </div>
    </section>
  );
};

export default PaymentSummary;
