import React, { useState } from "react";
import { useBookings } from "../context/BookingContext.jsx";
import { getAuthUser } from "../utils/authLocal.js";
import { useNavigate } from "react-router-dom";
import toast from 'react-hot-toast';

export default function BookingForm({ provider, onClose }) {
  const { createBooking } = useBookings();
  const navigate = useNavigate();
  const auth = getAuthUser() || { userId: "cust_demo", userName: "Demo Customer" };

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    
    if (!date || !time) {
      toast.error("Please select both date and time");
      return;
    }
    
    // Normalize IDs to strings for safe storage
    const booking = {
      customerId: String(auth.userId),
      customerName: auth.userName,
      providerId: String(provider.id),
      providerName: provider.name,
      serviceName: provider.serviceType || "Service",
      scheduledAt: `${date}T${time}`,
      price: provider.priceSample || 299,
      status: "pending",
      address: provider.address || provider.location || ""
    };
    
    try {
      createBooking(booking);
      
      // Show success toast and navigate to /my-bookings
      toast.success("Booking confirmed successfully!");
      onClose();
      navigate("/my-bookings");
    } catch (error) {
      console.error("Booking failed:", error);
      toast.error("Failed to create booking. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
          Select Date
        </label>
        <input
          type="date"
          id="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>
      
      <div>
        <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-1">
          Select Time
        </label>
        <input
          type="time"
          id="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>
      
      <div className="flex gap-3 pt-4">
        <button
          type="button"
          onClick={onClose}
          className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Confirm Booking
        </button>
      </div>
    </form>
  );
}