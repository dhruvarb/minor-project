import React, { useState } from "react";
import { sampleParkings } from "../../data/sampleParkings";

export default function AdminDashboard() {
  const [parkings, setParkings] = useState(sampleParkings);
  const [editing, setEditing] = useState(null); // id of parking being edited
  const [newPrices, setNewPrices] = useState({ hourly: {}, daily: {}, monthly: {} });

  const startEdit = (p) => {
    setEditing(p.id);
    setNewPrices({
      hourly: { ...p.prices.hourly },
      daily: { ...p.prices.daily },
      monthly: { ...p.prices.monthly },
    });
  };

  const saveEdit = (id) => {
    setParkings(
      parkings.map((p) =>
        p.id === id ? { ...p, prices: { ...newPrices } } : p
      )
    );
    setEditing(null);
    alert("Prices updated successfully!");
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-blue-600">
        Admin Dashboard
      </h1>

      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {parkings.map((p) => (
          <div key={p.id} className="bg-white shadow-md rounded-2xl overflow-hidden">
            <img src={p.image} alt={p.name} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h2 className="text-xl font-semibold">{p.name}</h2>
              <p className="text-gray-500">{p.location}</p>
              <p className={`mt-2 text-sm ${p.hasEVCharging ? "text-green-600" : "text-gray-600"}`}>
                {p.hasEVCharging ? "⚡ EV Charging Available" : "🚗 Regular Parking"}
              </p>
              
              {/* Vehicle capacities */}
              <div className="text-sm text-gray-700 mt-2">
                <p>Car: {p.capacity.car}</p>
                <p>Bike: {p.capacity.bike}</p>
                <p>EV Car: {p.capacity.evCar}</p>
                <p>EV Bike: {p.capacity.evBike}</p>
                <p>MiniBus: {p.capacity.miniBus}</p>
              </div>

              {/* Features */}
              <div className="flex flex-wrap gap-1 mt-2">
                {p.features.map((f, i) => (
                  <span
                    key={i}
                    className="bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded"
                  >
                    {f}
                  </span>
                ))}
              </div>

              {/* Price editing */}
              {editing === p.id ? (
                <div className="mt-4">
                  <h3 className="font-semibold mb-1">Edit Prices</h3>
                  {["hourly", "daily", "monthly"].map((period) => (
                    <div key={period} className="mb-2">
                      <p className="text-sm font-medium">{period.charAt(0).toUpperCase() + period.slice(1)}</p>
                      <input
                        type="number"
                        placeholder="Car"
                        className="border p-1 rounded w-1/2 mb-1"
                        value={newPrices[period].car}
                        onChange={(e) =>
                          setNewPrices({
                            ...newPrices,
                            [period]: { ...newPrices[period], car: Number(e.target.value) },
                          })
                        }
                      />
                      <input
                        type="number"
                        placeholder="Bike"
                        className="border p-1 rounded w-1/2 mb-1 ml-1"
                        value={newPrices[period].bike}
                        onChange={(e) =>
                          setNewPrices({
                            ...newPrices,
                            [period]: { ...newPrices[period], bike: Number(e.target.value) },
                          })
                        }
                      />
                      <input
                        type="number"
                        placeholder="EV Car"
                        className="border p-1 rounded w-1/2 mb-1"
                        value={newPrices[period].evCar}
                        onChange={(e) =>
                          setNewPrices({
                            ...newPrices,
                            [period]: { ...newPrices[period], evCar: Number(e.target.value) },
                          })
                        }
                      />
                      <input
                        type="number"
                        placeholder="EV Bike"
                        className="border p-1 rounded w-1/2 mb-1 ml-1"
                        value={newPrices[period].evBike}
                        onChange={(e) =>
                          setNewPrices({
                            ...newPrices,
                            [period]: { ...newPrices[period], evBike: Number(e.target.value) },
                          })
                        }
                      />
                    </div>
                  ))}
                  <div className="flex gap-2 mt-2">
                    <button
                      onClick={() => saveEdit(p.id)}
                      className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditing(null)}
                      className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => startEdit(p)}
                  className="mt-3 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                  Edit Prices
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
