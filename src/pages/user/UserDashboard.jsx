import React, { useState } from "react";
import { sampleParkings } from "../../data/sampleParkings";

export default function UserDashboard() {
  const [filter, setFilter] = useState({ type: "all", evOnly: false });
  const [selected, setSelected] = useState(null);
  const [duration, setDuration] = useState("hour");

  const filtered = sampleParkings.filter((p) => {
    if (filter.evOnly && !p.hasEVCharging) return false;
    return true;
  });

  const handleBook = (p) => setSelected(p);

  const handleConfirm = () => {
    alert(
      `✅ Booking confirmed at ${selected.name} for ${duration} (${filter.type})`
    );
    setSelected(null);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-blue-600">
        Available Parking Spaces
      </h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <select
          className="border p-2 rounded"
          value={filter.type}
          onChange={(e) => setFilter({ ...filter, type: e.target.value })}
        >
          <option value="all">All Vehicles</option>
          <option value="car">Car</option>
          <option value="bike">Bike</option>
          <option value="evCar">EV Car</option>
          <option value="evBike">EV Bike</option>
        </select>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={filter.evOnly}
            onChange={(e) => setFilter({ ...filter, evOnly: e.target.checked })}
          />
          EV Parking Only
        </label>
      </div>

      {/* Parking list */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="border rounded-xl shadow-md overflow-hidden bg-white hover:shadow-lg transition"
          >
            <img
              src={p.image}
              alt={p.name}
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold">{p.name}</h2>
              <p className="text-sm text-gray-600 mb-2">{p.location}</p>
              <p className={`text-sm ${p.hasEVCharging ? "text-green-600" : "text-gray-600"}`}>
                {p.hasEVCharging ? "⚡ EV Charging Available" : "🚗 Regular Parking"}
              </p>
              <p className="text-sm text-gray-700 mt-2">
                {filter.type === "all" && `Car (hourly): ₹${p.prices.hourly.car}`}
                {filter.type === "car" && `Car (hourly): ₹${p.prices.hourly.car}`}
                {filter.type === "bike" && `Bike (hourly): ₹${p.prices.hourly.bike}`}
                {filter.type === "evCar" && `EV Car (hourly): ₹${p.prices.hourly.evCar}`}
                {filter.type === "evBike" && `EV Bike (hourly): ₹${p.prices.hourly.evBike}`}
              </p>
              <button
                onClick={() => handleBook(p)}
                className="mt-3 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Booking modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-full max-w-sm shadow-lg">
            <h2 className="text-xl font-bold mb-2">{selected.name}</h2>
            <p className="text-gray-600 mb-3">
              Choose duration and confirm your booking.
            </p>
            <select
              className="border p-2 rounded w-full mb-4"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            >
              <option value="hour">Hourly</option>
              <option value="day">Daily</option>
              <option value="month">Monthly</option>
            </select>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setSelected(null)}
                className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
