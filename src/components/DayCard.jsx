import React from "react";

const DayCard = ({
  day,
  date,
  title,
  image = "",
  schedule = {}
}) => {
  return (
    <section className="flex flex-col md:flex-row bg-white border border-gray-200 rounded-xl shadow-md overflow-hidden w-full max-w-5xl mx-auto mb-6">
      
      {/* Day Label */}
      <aside className="bg-purple-900 text-white flex items-center justify-center w-full md:w-24 min-h-[64px] py-4 md:py-0 md:rounded-r-2xl">
        <p className="text-lg font-semibold text-center md:-rotate-90">
          Day {day}
        </p>
      </aside>

      {/* Main Content */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6 p-6 w-full">
        
        {/* Image & Info */}
        <div className="flex flex-col items-center text-center md:w-1/3">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-purple-200">
            <img
              src={image}
              alt={title || `Day ${day}`}
              className="object-cover w-full h-full"
            />
          </div>
          <h3 className="text-lg font-bold mt-3">{date}</h3>
          <p className="text-gray-600 text-sm">{title}</p>
        </div>

        {/* Timeline */}
        <div className="relative md:w-2/3 w-full pl-6">
          {/* Vertical line */}
          <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-purple-600" />

          {Object.entries(schedule).map(([timeOfDay, activities], idx, arr) => (
            <div
              key={timeOfDay}
              className={`flex items-start relative ${idx < arr.length - 1 ? "mb-6" : ""}`}
            >
              {/* Dot */}
              <div className="w-3 h-3 bg-white border-2 border-purple-600 rounded-full absolute left-2 top-1.5" />

              {/* Schedule Content */}
              <div className="ml-6">
                <h4 className="font-semibold text-gray-800 capitalize">
                  {timeOfDay}
                </h4>
                <ul className="list-disc ml-5 text-sm text-gray-700 space-y-1">
                  {activities.map((activity, index) => (
                    <li key={index}>{activity}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DayCard;
