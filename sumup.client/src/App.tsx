import { useState, useEffect } from "react";
import type { Place, EditFormState } from "./types";
import SalonCard from "./SalonCard";

export default function SalonsApp() {
  const city = "Warsaw";

  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const [selectedDistrict, setSelectedDistrict] = useState<string>("All");

  const fetchPlaces = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/places/${city}`);
      if (!response.ok) throw new Error("Failed to fetch salons");

      const json = await response.json();

      const sortedPlaces = json.data.sort(
        (a: Place, b: Place) => b.rating - a.rating,
      );
      setPlaces(sortedPlaces);
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError("An unknown error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveDetails = async (id: string, editForm: EditFormState) => {
    try {
      const servicesArray = editForm.services
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s.length > 0);
      const response = await fetch(`/api/places/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...editForm, services: servicesArray }),
      });

      if (!response.ok) throw new Error("Failed to save salon details");

      setPlaces((prev) =>
        prev.map((p) =>
          p.id === id ? { ...p, ...editForm, services: servicesArray } : p,
        ),
      );
      setEditingId(null);
    } catch (err: unknown) {
      if (err instanceof Error) alert(err.message);
    }
  };

  useEffect(() => {
    const initLoad = async () => {
      await fetchPlaces();
    };
    initLoad();
  }, []);

  const uniqueDistricts = [
    "All",
    ...Array.from(
      new Set(
        places.map((p) =>
          p.district === "Unknown District" ? "Unspecified" : p.district,
        ),
      ),
    ).sort(),
  ];

  const filteredPlaces = places.filter((p) => {
    if (selectedDistrict === "All") return true;
    const displayDist =
      p.district === "Unknown District" ? "Unspecified" : p.district;
    return displayDist === selectedDistrict;
  });

  return (
    <div className="min-h-screen !bg-white p-4 md:p-8 flex justify-center">
      <div className="flex flex-col h-full rounded-3xl p-4 md:p-8 w-full max-w-5xl border border-gray-100 overflow-hidden shadow-sm">
        <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-gray-100 pb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              Top Salons in {city}
            </h2>
          </div>

          {!loading && !error && places.length > 0 && (
            <div className="flex items-center gap-3 bg-gray-50 px-4 py-2 rounded-xl border border-gray-200 w-full md:w-auto">
              <span className="text-sm font-semibold text-gray-600 whitespace-nowrap">
                District:
              </span>
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="bg-transparent text-sm font-bold text-black focus:outline-none cursor-pointer w-full md:w-auto"
              >
                {uniqueDistricts.map((district) => (
                  <option key={district} value={district}>
                    {district}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {loading && (
          <div className="py-12 text-center text-gray-400 font-medium">
            Loading salons...
          </div>
        )}
        {error && (
          <div className="py-12 text-center text-red-500 font-medium">
            Error: {error}
          </div>
        )}

        {!loading && !error && (
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-10 gap-2 px-4 sm:px-6 py-2 text-gray-400 text-xs sm:text-sm uppercase tracking-wider font-medium">
              <div className="col-span-7">Salon Name</div>
              <div className="col-span-3 text-right">Rating</div>
            </div>

            {filteredPlaces.map((place) => {
              const absoluteRank =
                places.findIndex((p) => p.id === place.id) + 1;

              return (
                <SalonCard
                  key={place.id}
                  place={place}
                  absoluteRank={absoluteRank}
                  isExpanded={expandedId === place.id || editingId === place.id}
                  isEditing={editingId === place.id}
                  onToggleExpand={() =>
                    setExpandedId(expandedId === place.id ? null : place.id)
                  }
                  onStartEdit={() => setEditingId(place.id)}
                  onCancelEdit={() => setEditingId(null)}
                  onSaveEdit={handleSaveDetails}
                />
              );
            })}

            {filteredPlaces.length === 0 && (
              <div className="text-center py-12 text-gray-400 italic">
                No salons found in this district.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
