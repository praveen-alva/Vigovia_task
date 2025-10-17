// src/data.js
export const ITINERARY_DATA = [
    {
      day: 1,
      date: '27th November',
      title: 'Arrival in Singapore & City Exploration',
      image: 'https://images.unsplash.com/photo-1542159676-43b573514781?w=400&h=400&fit=crop', // Replace with a real URL
      events: [
        { time: 'Morning', description: 'Arrive in Singapore. Transfer from Airport to Hotel.' },
        { time: 'Afternoon', description: 'Check into Your Hotel. Visit Marina Bay Sands Sky Park (2-3 Hours). Optional: Stroll Along Marina Bay Waterfront Promenade Or Helix Bridge.', travelers: ['S', 'S', 'A', 'K'] },
        { time: 'Evening', description: 'Explore Gardens By The Bay, Including Super Tree Grove (3-4 Hours).' },
      ],
    },
    {
      day: 2,
      date: '27th November',
      title: 'Singapore City Excursion',
      image: 'https://images.unsplash.com/photo-1549477001-a1e127339735?w=400&h=400&fit=crop',
      events: [
        { time: 'Morning', description: 'Arrive in Singapore. Transfer from Airport to Hotel.' },
        { time: 'Afternoon', description: 'Check into Your Hotel. Visit Marina Bay Sands Sky Park (2-3 Hours). Optional: Stroll Along Marina Bay Waterfront Promenade Or Helix Bridge.' },
        { time: 'Evening', description: 'Explore Gardens By The Bay, Including Super Tree Grove (3-4 Hours).' },
      ],
    },
    {
      day: 3,
      date: '27th November',
      title: 'Gardens By The Bay + Marina Bay',
      image: 'https://images.unsplash.com/photo-1582266200259-21b79f8c0570?w=400&h=400&fit=crop',
      events: [
        { time: 'Morning', description: 'Arrive in Singapore. Transfer from Airport to Hotel.' },
        { time: 'Afternoon', description: 'Check into Your Hotel. Visit Marina Bay Sands Sky Park (2-3 Hours). Optional: Stroll Along Marina Bay Waterfront Promenade Or Helix Bridge.' },
        { time: 'Evening', description: 'Explore Gardens By The Bay, Including Super Tree Grove (3-4 Hours).' },
      ],
    },
  ];
  
  export const HEADER_DATA = {
    name: "Sejal Sinha",
    details: [
      { label: "Departure From", value: "Mumbai" },
      { label: "Departure", value: "31/10/2025" },
      { label: "Arrival", value: "01/11/2025" },
      { label: "Destination", value: "Singapore" },
      { label: "No. of Travellers", value: 4 },
    ]
  };