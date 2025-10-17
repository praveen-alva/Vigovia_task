import React, { useState } from "react";

const Banner = () => {
  const [formData, setFormData] = useState({
    from: "",
    to: "",
    startDate: "",
    endDate: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Itinerary Search Data:", formData);
    // 🔍 You can trigger API call or route change here
  };

  const inputClass =
    "w-full px-4 py-2 border border-purple-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500";

  const labelClass = "block text-purple-800 text-sm font-semibold mb-1";

  return (
    <div className="bg-purple-100 py-10 px-6 md:px-12 rounded-xl shadow-md max-w-5xl mx-auto mt-6">
      <h2 className="text-2xl font-bold text-purple-900 mb-6 text-center">
        Plan Your Travel
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <div>
          <label htmlFor="from" className={labelClass}>
            From
          </label>
          <input
            type="text"
            id="from"
            name="from"
            placeholder="Enter starting location"
            value={formData.from}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="to" className={labelClass}>
            To
          </label>
          <input
            type="text"
            id="to"
            name="to"
            placeholder="Enter destination"
            value={formData.to}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="startDate" className={labelClass}>
            Start Date
          </label>
          <input
            type="date"
            id="startDate"
            name="startDate"
            value={formData.startDate}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="endDate" className={labelClass}>
            End Date
          </label>
          <input
            type="date"
            id="endDate"
            name="endDate"
            value={formData.endDate}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        {/* Submit Button (full width on small, centered on large) */}
        <div className="md:col-span-2 lg:col-span-4 mt-6 text-center">
          <button
            type="submit"
            className="bg-purple-700 text-white font-semibold px-6 py-2 rounded hover:bg-purple-800 transition"
          >
            Search Itinerary
          </button>
        </div>
      </form>
    </div>
  );
};

export default Banner;
