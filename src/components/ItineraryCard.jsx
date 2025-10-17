import React from "react";

const ItineraryCard = ({ day, date, image, activities }) => {
  return (
    <div className="border rounded-lg p-4 flex flex-col md:flex-row gap-4 md:gap-6 shadow-sm hover:shadow-md transition">
      
      {/* Left side: Day & Image */}
      <div className="flex flex-col items-center md:items-start md:w-48 bg-purple-700 text-white rounded-lg p-3">
        <div className="text-lg font-bold">{day}</div>
        <img
          src={image}
          alt={`Day ${day}`}
          className="w-32 h-24 object-cover rounded-md mt-2"
        />
        <div className="mt-2 text-sm text-center md:text-left">
          <div className="font-semibold">{date}</div>
          <div className="text-xs">Arrival In Singapore & City Exploration</div>
        </div>
      </div>

      {/* Right side: Activities */}
      <div className="flex-1 flex flex-col justify-center">
        {activities.map((slot, index) => (
          <div key={index} className="flex gap-3 items-start mb-3">
            <div className="font-semibold w-24">{slot.time}</div>
            <ul className="list-disc list-inside text-sm text-gray-700">
              {slot.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ItineraryCard;
