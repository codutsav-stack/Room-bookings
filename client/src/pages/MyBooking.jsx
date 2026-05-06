import React, { useState } from "react";
import Title from "../Components/Title";
import { assets, userBookingsDummyData } from "../assets/assets";

const MyBooking = () => {

    const [bookings, setBookings] = useState(userBookingsDummyData)



    return (
        <div className="py-28 md:pb-35 md:pt-32 px-4 md:px-16 lg:px-24 xl:px-32">

            <Title
                title='My Booking'
                subTitle='Easily manage your past, current, and upcoming hotel reservations in one place.'
                align='left'
            />

            <div className="max-w-6xl mt-8 w-full text-gray-800">

                {/* Header */}
                <div className="hidden md:grid md:grid-cols-[3fr_2fr_1fr] w-full border-b border-gray-300 font-medium text-base py-3">
                    <div>Hotels</div>
                    <div>Date & Timings</div>
                    <div>Payment</div>
                </div>

                {bookings.map((booking) => (
                    <div
                        key={booking._id}
                        className="grid grid-cols-1 md:grid-cols-[3fr_2fr_1fr] w-full border-b border-gray-300 py-6 first:border-t"
                    >

                        {/* ✅ Hotels Section */}
                        <div className="flex gap-4 items-start">

                            <img
                                src={booking.room.images[0]}
                                alt="hotel-img"
                                className="w-24 h-24 md:w-32 md:h-32 rounded-lg shadow object-cover"
                            />

                            <div className="flex flex-col gap-2">

                                <p className="font-playfair text-lg md:text-xl">
                                    {booking.hotel.name}
                                    <span className="text-sm">
                                        {" "}({booking.room.roomType})
                                    </span>
                                </p>

                                <div className="flex items-center gap-1 text-sm text-gray-500">
                                    <img src={assets.locationIcon} className="w-4" />
                                    <span>{booking.hotel.address}</span>
                                </div>

                                <div className="flex items-center gap-1 text-sm text-gray-500">
                                    <img src={assets.guestsIcon} className="w-4" />
                                    <span>Guests: {booking.guests}</span>
                                </div>

                                <p className="text-sm font-medium">
                                    Total: ${booking.totalPrice}
                                </p>

                            </div>
                        </div>

                        {/* ✅ Date Section */}
                        <div className="flex flex-col justify-center gap-2 mt-3 md:mt-0">

                            <div>
                                <p className="font-medium">Check-In</p>
                                <p className="text-gray-500 text-sm">
                                    {new Date(booking.checkInDate).toDateString()}
                                </p>
                            </div>

                            <div>
                                <p className="font-medium">Check-Out</p>
                                <p className="text-gray-500 text-sm">
                                    {new Date(booking.checkOutDate).toDateString()}
                                </p>
                            </div>

                        </div>

                        {/* ✅ Payment Section */}
                        <div className="flex items-center md:justify-center mt-3 md:mt-0">

                            <div className="flex items-center gap-2">
                                <div className={`h-3 w-3 rounded-full ${booking.isPaid ? "bg-green-500" : "bg-red-500"
                                    }`}></div>

                                <p className="text-sm font-medium">
                                    {booking.isPaid ? "Paid" : "Unpaid"}
                                </p>
                            </div>
                            {!booking.isPaid && (
                                <button className="px-6 py-2 ml-3 text-xs font-medium text-white 
bg-blue-600 rounded-full shadow-md 
hover:bg-blue-700 hover:shadow-lg hover:scale-105 
transition-all duration-300 cursor-pointer">
                                    Pay Now
                                </button>
                            )}

                        </div>

                    </div>
                ))}

            </div>
        </div>
    )
}

export default MyBooking;