import React, { useRef } from "react";
import html2pdf from "html2pdf.js";
import DayCard from "./components/DayCard";
import BookingSummary from "./components/BookingSummary";
import Banner from "./components/Banner";
import "./index.css";
const itineraryData = [
  {
    day: 1,
    date: "27th November",
    title: "Arrival In Singapore & City Exploration",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    schedule: {
      morning: ["Arrive in Singapore. Transfer from Airport to Hotel."],
      afternoon: [
        "Check into your hotel.",
        "Visit Marina Bay Sands Sky Park (2-3 Hours).",
        "Optional: Stroll along Marina Bay Waterfront Promenade or Helix Bridge.",
      ],
      evening: [
        "Explore Gardens By The Bay, including Super Tree Grove (3-4 Hours).",
      ],
    },
  },
  {
    day: 2,
    date: "27th November",
    title: "Arrival In Singapore & City Exploration",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    schedule: {
      morning: ["Arrive in Singapore. Transfer from Airport to Hotel."],
      afternoon: [
        "Check into your hotel.",
        "Visit Marina Bay Sands Sky Park (2-3 Hours).",
        "Optional: Stroll along Marina Bay Waterfront Promenade or Helix Bridge.",
      ],
      evening: [
        "Explore Gardens By The Bay, including Super Tree Grove (3-4 Hours).",
      ],
    },
  
  },
  {
    day: 3,
    date: "27th November",
    title: "Arrival In Singapore & City Exploration",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    schedule: {
      morning: ["Arrive in Singapore. Transfer from Airport to Hotel."],
      afternoon: [
        "Check into your hotel.",
        "Visit Marina Bay Sands Sky Park (2-3 Hours).",
        "Optional: Stroll along Marina Bay Waterfront Promenade or Helix Bridge.",
      ],
      evening: [
        "Explore Gardens By The Bay, including Super Tree Grove (3-4 Hours).",
      ],
    },
  
  },
  
  // Add more days here as needed...
];

const App = () => {
  const itineraryRef = useRef();

  const handleDownloadPDF = () => {
    const element = itineraryRef.current;
    const opt = {
      margin: 0.5,
      filename: "booking-itinerary.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
    };

    html2pdf().set(opt).from(element).save();
  };

  return (
    <div ref={itineraryRef} className="bg-gray-100 min-h-screen p-4 space-y-8">
      <Banner />
      {itineraryData.map((day, index) => (
        <DayCard key={index} {...day} />
      ))}
      <BookingSummary onDownload={handleDownloadPDF} />
    </div>
  );
};

export default App;