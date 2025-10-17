import React from "react";

import PaymentSummary from "./PaymentSummary";
import FlightSummary from "./FlightSummary";
// const paymentDetails = [
//     { installment: "Installment 1", amount: "3,50,000", Due: "Initial Payment" },
//     { installment: "Installment 2", amount: "4,00,000", Due: "Post Visa Approval" },
//     { installment: "Installment 3", amount: "Remaining", Due: "20 Days Before Departure" },
// ];





           

const BookingSummary = ({onDownload}) => {
   

    const hotels = [
        {
            city: "Singapore",
            checkIn: "24/02/2024",
            checkOut: "26/02/2024",
            nights: 2,
            name: "Super Townhouse Oak Vashi Formerly Blue Diamond",
        },
        {
            city: "Singapore",
            checkIn: "24/02/2024",
            checkOut: "26/02/2024",
            nights: 2,
            name: "Super Townhouse Oak Vashi Formerly Blue Diamond",
        },
        {
            city: "Singapore",
            checkIn: "24/02/2024",
            checkOut: "26/02/2024",
            nights: 2,
            name: "Super Townhouse Oak Vashi Formerly Blue Diamond",
        },
        {
            city: "Singapore",
            checkIn: "24/02/2024",
            checkOut: "26/02/2024",
            nights: 2,
            name: "Super Townhouse Oak Vashi Formerly Blue Diamond",
        },
    ];

    const notes = [
        {
            point: "Airlines Standard Policy",
            details:
                "In case of visa rejection, visa fees or any other non-cancellable component cannot be reimbursed at any cost.",
        },
        {
            point: "Flight/Hotel Cancellation",
            details:
                "In case of visa rejection, visa fees or any other non-cancellable component cannot be reimbursed at any cost.",
        },
        {
            point: "Trip Insurance",
            details:
                "In case of visa rejection, visa fees or any other non-cancellable component cannot be reimbursed at any cost.",
        },
        {
            point: "Hotel Check-In & Check Out",
            details:
                "In case of visa rejection, visa fees or any other non-cancellable component cannot be reimbursed at any cost.",
        },
        {
            point: "Visa Rejection",
            details:
                "In case of visa rejection, visa fees or any other non-cancellable component cannot be reimbursed at any cost.",
        },
    ];
    const servicesData = [
        {
            services: "Flight Ticket And Hotel Vouchers",
            sdetails: "Delivered 3 Days Post Full Payment",

        },
        {
            services: "Web Check-In",
            sdetails: "Boarding Pass Delivery Via Email/WhatsApp",

        },
        {
            services: "Support",
            sdetails: "Chat Support-Response Time:4 Hours",
        },
        {
            services: "Cancellation Support",
            sdetails: "Provided",

        },
        {
            services: "Trip Support",
            sdetails: "Response Time:5 Minutes",

        },

    ];
    const inclusionSummary = [
        {
            category: "Flight",
            count: 2,
            idetails: "All Flights Mentioned",
            status: "Awaiting Confirmation",

        },
        {
            category: "Tourist Tax",
            count: 2,
            idetails: "Yotel(Singapore),Oakwood(Sydney),Mercute(Caims),Novotel(Gold Coast),Hpliday Inn(Melbourne)",
            status: "Awaiting Confirmation",
        },
        {
            category: "Hotel",
            count: 2,
            idetails: "Airport to Hotel-Hotel To Attractions-Day Trip if Any",
            status: "Included",
        },
    ];
    const activityTable = [
        {
            acity: "RioDeo Janeiro",
            activity: "Sydney Harber Cruise &Taronga Zoo",
            type: "Natue/Sightseeing",
            time: "2-3 Hours",
        },
        {
            acity: "RioDeo Janeiro",
            activity: "Sydney Harber Cruise &Taronga Zoo",
            type: "Natue/Sightseeing",
            time: "2-3 Hours",
        },
        {
            acity: "RioDeo Janeiro",
            activity: "Sydney Harber Cruise &Taronga Zoo",
            type: "Natue/Sightseeing",
            time: "2-3 Hours",
        },
        {
            acity: "RioDeo Janeiro",
            activity: "Sydney Harber Cruise &Taronga Zoo",
            type: "Natue/Sightseeing",
            time: "2-3 Hours",
        },
        {
            acity: "RioDeo Janeiro",
            activity: "Sydney Harber Cruise &Taronga Zoo",
            type: "Natue/Sightseeing",
            time: "2-3 Hours",
        },
        {
            acity: "RioDeo Janeiro",
            activity: "Sydney Harber Cruise &Taronga Zoo",
            type: "Natue/Sightseeing",
            time: "2-3 Hours",
        },
        {
            acity: "RioDeo Janeiro",
            activity: "Sydney Harber Cruise &Taronga Zoo",
            type: "Natue/Sightseeing",
            time: "2-3 Hours",
        },
        {
            acity: "RioDeo Janeiro",
            activity: "Sydney Harber Cruise &Taronga Zoo",
            type: "Natue/Sightseeing",
            time: "2-3 Hours",
        },
        {
            acity: "RioDeo Janeiro",
            activity: "Sydney Harber Cruise &Taronga Zoo",
            type: "Natue/Sightseeing",
            time: "2-3 Hours",
        },
        {
            acity: "RioDeo Janeiro",
            activity: "Sydney Harber Cruise &Taronga Zoo",
            type: "Natue/Sightseeing",
            time: "2-3 Hours",
        },
        {
            acity: "RioDeo Janeiro",
            activity: "Sydney Harber Cruise &Taronga Zoo",
            type: "Natue/Sightseeing",
            time: "2-3 Hours",
        },


    ];

    const payment=[
        {
            tamount:"9,0000 For 3 Tax(Inclusive Of GST)"
        },
        {
            tcs:"Not Collected",
        }
    ];
    const paymentDetails=[ 
        {
            installment:"Installment 1",
            amount:"3,50,000",
            Due:"Initial Payment",

        },
        {
            installment:"Installment 2",
            amount:"4,00,000",
            Due:"Post visa Approval",

        },
        {
            installment:"Installment 3",
amount:"Remainig",
            Due:"20 Days Before Departure",

        },

    ];

    return (
        <div className="p-6 bg-white space-y-10">
            {/* Flight Summary */}
            <FlightSummary/>
            {/* Hotel Bookings */}
            <div className="border border-blue-400 rounded-md p-6">
                <h2 className="text-2xl font-semibold mb-6">
                    Hotel <span className="text-purple-600 font-bold">Bookings</span>
                </h2>

                <div className="grid grid-cols-5 gap-5 text-center text-sm">
                    {[
                        { title: "City", key: "city" },
                        { title: "Check In", key: "checkIn" },
                        { title: "Check Out", key: "checkOut" },
                        { title: "Nights", key: "nights" },
                        { title: "Hotel Name", key: "name" },
                    ].map((col) => (
                        <div key={col.key} className="bg-purple-50 rounded-3xl overflow-hidden">
                            <div className="bg-purple-900 text-white font-medium py-3 rounded-t-2xl">
                                {col.title}
                            </div>
                            {hotels.map((hotel, i) => (
                                <div
                                    key={i}
                                    className="py-3 text-gray-800 border-t border-white px-3"
                                >
                                    {hotel[col.key]}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>

                <ul className="mt-6 text-xs text-gray-600 list-decimal pl-5 space-y-1">
                    <li>All Hotels Are Tentative And Can Be Replaced With Similar.</li>
                    <li>Breakfast Included For All Hotel Stays.</li>
                    <li>All Hotels Will Be 4* And Above Category.</li>
                    <li>
                        A maximum occupancy of 2 people/room is allowed in most hotels.
                    </li>
                </ul>
            </div>

            {/* Important Notes */}
            <div className="border border-blue-400 rounded-md p-6">
                <h2 className="text-2xl font-semibold mb-6">
                    Important <span className="text-purple-600 font-bold">Notes</span>
                </h2>

                <div className="grid grid-cols-[1fr_3fr] gap-5 text-center text-sm">
                    {/* Points */}
                    <div className="bg-purple-50 rounded-3xl overflow-hidden">
                        <div className="bg-purple-900 text-white font-medium py-3 rounded-t-2xl">
                            Points
                        </div>
                        {notes.map((note, i) => (
                            <div key={i} className="py-3 text-gray-800 border-t border-white">
                                {note.point}
                            </div>
                        ))}
                    </div>

                    {/* Details */}
                    <div className="bg-purple-50 rounded-3xl overflow-hidden">
                        <div className="bg-purple-900 text-white font-medium py-3 rounded-t-2xl">
                            Details
                        </div>
                        {notes.map((note, i) => (
                            <div
                                key={i}
                                className="py-3 text-gray-800 border-t border-white px-3 text-left"
                            >
                                {note.details}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            {/* Services Summary */}
            <div className="border border-blue-400 rounded-md p-6">
                <h2 className="text-2xl font-semibold mb-6">
                    Scope Of <span className="text-purple-600 font-bold">Service </span>
                </h2>

                <div className="grid grid-cols-[1fr_3fr] gap-5 text-center text-sm">
                    {/* Service */}
                    <div className="bg-purple-50 rounded-3xl overflow-hidden">
                        <div className="bg-purple-900 text-white font-medium py-3 rounded-t-2xl">
                            Service
                        </div>
                        {servicesData.map((service, i) => (
                            <div key={i} className="py-3 text-gray-800 border-t border-white">
                                {service.services}
                            </div>
                        ))}
                    </div>

                    {/* Details */}
                    <div className="bg-purple-50 rounded-3xl overflow-hidden">
                        <div className="bg-purple-900 text-white font-medium py-3 rounded-t-2xl">
                            Details
                        </div>
                        {servicesData.map((service, i) => (
                            <div
                                key={i}
                                className="py-3 text-gray-800 border-t border-white px-3 text-left"
                            >
                                {service.sdetails}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            {/* Inclusion Summary */}
            <div className="border border-blue-400 rounded-md p-6">
                <h2 className="text-2xl font-semibold mb-6">
                    Inclusion <span className="text-purple-600 font-bold">Summary</span>
                </h2>

                <div className="grid grid-cols-4 gap-5 text-center text-sm">
                    {/* Category */}
                    <div className="bg-purple-50 rounded-3xl overflow-hidden">
                        <div className="bg-purple-900 text-white font-medium py-3 rounded-t-2xl">
                            Category
                        </div>
                        {inclusionSummary.map((item, i) => (
                            <div key={i} className="py-3 text-gray-800 border-t border-white">
                                {item.category}
                            </div>
                        ))}
                    </div>

                    {/* Count */}
                    <div className="bg-purple-50 rounded-3xl overflow-hidden">
                        <div className="bg-purple-900 text-white font-medium py-3 rounded-t-2xl">
                            Count
                        </div>
                        {inclusionSummary.map((item, i) => (
                            <div key={i} className="py-3 text-gray-800 border-t border-white">
                                {item.count}
                            </div>
                        ))}
                    </div>

                    {/* Inclusion Details */}
                    <div className="bg-purple-50 rounded-3xl overflow-hidden">
                        <div className="bg-purple-900 text-white font-medium py-3 rounded-t-2xl">
                            Details
                        </div>
                        {inclusionSummary.map((item, i) => (
                            <div key={i} className="py-3 text-gray-800 border-t border-white">
                                {item.idetails}
                            </div>
                        ))}
                    </div>

                    {/* Status */}
                    <div className="bg-purple-50 rounded-3xl overflow-hidden">
                        <div className="bg-purple-900 text-white font-medium py-3 rounded-t-2xl">
                            Status
                        </div>
                        {inclusionSummary.map((item, i) => (
                            <div key={i} className="py-3 text-gray-800 border-t border-white">
                                {item.status}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            {/* Activity Table - CORRECTED SECTION */}
            <div className="border border-blue-400 rounded-md p-6">
                <h2 className="text-2xl font-semibold mb-6">
                    Activity<span className="text-purple-600 font-bold">Table</span>
                </h2>

                {/* Use grid-cols-4 and map over column definitions */}
                <div className="grid grid-cols-4 gap-5 text-center text-sm">
                    {[
                        { title: "City", key: "acity" },
                        { title: "Activity", key: "activity" },
                        { title: "Type", key: "type" },
                        { title: "Time Required", key: "time" },
                    ].map((col) => (
                        <div key={col.key} className="bg-purple-50 rounded-3xl overflow-hidden">
                            {/* Column Header */}
                            <div className="bg-purple-900 text-white font-medium py-3 rounded-t-2xl">
                                {col.title}
                            </div>
                            {/* Column Data */}
                            {activityTable.map((item, i) => (
                                <div
                                    key={i}
                                    className="py-3 text-gray-800 border-t border-white px-3"
                                >
                                    {/* Access data using the key from the column definition */}
                                    {item[col.key]}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
            <h2 className="text-2xl font-semibold mb-6">
                Terms and<span className="text-purple-600 font-bold"> Conditions</span>
            </h2>
            <h2 className="text-2xl underline mb-6 text-blue-600">
                View all terms and conditions
            </h2>
            <PaymentSummary onDownload={onDownload}/>
           
      
        </div>
    );
};

export default BookingSummary;
