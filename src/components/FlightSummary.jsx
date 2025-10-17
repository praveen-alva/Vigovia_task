import React from "react";

const ChevronCard = ({ label = "", value = "", subtext = "" }) => {
  const chevronStyle = {
    clipPath: "polygon(0% 0%, 85% 0%, 100% 50%, 85% 100%, 0% 100%)",
    height: "100%",
    width: "120px",
    minWidth: "80px",
  };

  return (
    <article className="flex w-full h-16 rounded-xl overflow-hidden border border-purple-300 shadow-md hover:shadow-lg transition cursor-pointer">
      {/* Chevron Side */}
      <div
        style={chevronStyle}
        className="flex items-center justify-center bg-purple-100 text-purple-700 font-semibold"
      >
        {label}
      </div>

      {/* Main Content */}
      <div className="flex-grow flex flex-col justify-center px-4">
        <p className="text-base font-bold text-gray-900">{value}</p>
        {subtext && <span className="text-xs text-gray-600">{subtext}</span>}
      </div>
    </article>
  );
};

const FlightSummary = () => {
  const flights = [
    {
      date: "Thu 10 Jan’24",
      route: "Fly Air India (AX-123) From Delhi (DEL) To Singapore (SIN).",
    },
    {
      date: "Fri 11 Jan’24",
      route: "Fly Air India (AX-124) From Singapore (SIN) To Sydney (SYD).",
    },
    {
      date: "Mon 15 Jan’24",
      route: "Fly Air India (AX-125) From Sydney (SYD) To Delhi (DEL).",
    },
  ];

  return (
    <section className="w-full p-0">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        Flight <span className="text-purple-600">Summary</span>
      </h2>

      <div className="space-y-4">
        {flights.map((flight, index) => (
          <ChevronCard
            key={index}
            label={flight.date}
            value={flight.route}
          />
        ))}
      </div>
    </section>
  );
};

export default FlightSummary;
