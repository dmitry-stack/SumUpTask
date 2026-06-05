import { useState } from "react";
import type { Place, EditFormState } from "./types";
import { renderPrice } from "./utils";

interface SalonCardProps {
  place: Place;
  absoluteRank: number;
  isExpanded: boolean;
  isEditing: boolean;
  onToggleExpand: () => void;
  onStartEdit: (place: Place) => void;
  onCancelEdit: () => void;
  onSaveEdit: (id: string, updatedData: EditFormState) => void;
}

export default function SalonCard({
  place,
  absoluteRank,
  isExpanded,
  isEditing,
  onToggleExpand,
  onStartEdit,
  onCancelEdit,
  onSaveEdit,
}: SalonCardProps) {
  const [editForm, setEditForm] = useState<EditFormState>({
    name: place.name,
    address: place.address,
    phone: place.phone,
    website: place.website,
    priceLevel: place.priceLevel,
    services: place.services.join(", "),
  });

  const handleEditClick = () => {
    setEditForm({
      name: place.name,
      address: place.address,
      phone: place.phone,
      website: place.website,
      priceLevel: place.priceLevel,
      services: place.services.join(", "),
    });
    onStartEdit(place);
  };

  const displayDistrict =
    place.district === "Unknown District" ? "Unspecified" : place.district;

  return (
    <div
      className={`transition-all duration-300 rounded-2xl border ${isExpanded ? "bg-white border-gray-200 shadow-lg my-2" : "bg-gray-50 border-transparent hover:bg-gray-100"} overflow-hidden`}
    >
      <div
        onClick={onToggleExpand}
        className="grid grid-cols-10 gap-2 px-4 sm:px-6 py-4 items-center cursor-pointer select-none"
      >
        <div className="col-span-7 flex flex-col xl:flex-row xl:items-center gap-1 xl:gap-3">
          <div className="flex items-center gap-2">
            <span className="text-gray-400 font-mono text-sm font-semibold w-6 min-w-[24px]">
              #{absoluteRank}
            </span>
            <span
              className={`font-bold text-sm sm:text-base transition-colors line-clamp-1 ${isExpanded ? "text-black" : "text-gray-700"}`}
            >
              {place.name}
            </span>
          </div>
          {displayDistrict !== "Unspecified" && (
            <span className="inline-flex text-[10px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full border border-indigo-100 w-max mt-1 xl:mt-0">
              {displayDistrict}
            </span>
          )}
        </div>

        <div className="col-span-3 text-right flex justify-end items-center">
          <span className="inline-flex items-center justify-center bg-black text-white px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg text-xs font-bold">
            ★ {place.rating > 0 ? place.rating.toFixed(1) : "N/A"}
          </span>
        </div>
      </div>

      <div
        className={`transition-all duration-300 ease-in-out ${isExpanded ? "max-h-[1200px] opacity-100 pb-6" : "max-h-0 opacity-0"}`}
      >
        <div className="px-4 sm:px-6 pt-2 border-t border-gray-100 mx-2 sm:mx-4 mt-2">
          {isEditing ? (
            <div className="space-y-4 pt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) =>
                      setEditForm({ ...editForm, name: e.target.value })
                    }
                    className="w-full p-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black bg-gray-50"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1">
                    Phone
                  </label>
                  <input
                    type="text"
                    value={editForm.phone}
                    onChange={(e) =>
                      setEditForm({ ...editForm, phone: e.target.value })
                    }
                    className="w-full p-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black bg-gray-50"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs font-bold text-gray-500 block mb-1">
                    Address
                  </label>
                  <textarea
                    value={editForm.address}
                    onChange={(e) =>
                      setEditForm({ ...editForm, address: e.target.value })
                    }
                    className="w-full p-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black bg-gray-50"
                    rows={2}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1">
                    Website
                  </label>
                  <input
                    type="text"
                    value={editForm.website}
                    onChange={(e) =>
                      setEditForm({ ...editForm, website: e.target.value })
                    }
                    className="w-full p-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black bg-gray-50"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1">
                    Price Level
                  </label>
                  <select
                    value={editForm.priceLevel}
                    onChange={(e) =>
                      setEditForm({ ...editForm, priceLevel: e.target.value })
                    }
                    className="w-full p-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black bg-gray-50"
                  >
                    <option value="Not specified">Not specified</option>
                    <option value="PRICE_LEVEL_INEXPENSIVE">
                      Inexpensive ($)
                    </option>
                    <option value="PRICE_LEVEL_MODERATE">Moderate ($$)</option>
                    <option value="PRICE_LEVEL_EXPENSIVE">
                      Expensive ($$$)
                    </option>
                    <option value="PRICE_LEVEL_VERY_EXPENSIVE">
                      Very Expensive ($$$$)
                    </option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs font-bold text-gray-500 block mb-1">
                    Services (comma separated)
                  </label>
                  <input
                    type="text"
                    value={editForm.services}
                    onChange={(e) =>
                      setEditForm({ ...editForm, services: e.target.value })
                    }
                    className="w-full p-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black bg-gray-50"
                  />
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => onSaveEdit(place.id, editForm)}
                  className="bg-black hover:bg-gray-800 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-sm"
                >
                  Save Changes
                </button>
                <button
                  onClick={onCancelEdit}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="pt-4 flex flex-col md:flex-row justify-between gap-6">
              <div className="flex-1">
                <p className="text-sm text-gray-600 mb-4 font-medium">
                  {place.address}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 mb-4 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-400">Phone:</span>
                    <span className="text-gray-800">{place.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-400">
                      Reviews:
                    </span>
                    <span className="text-gray-800">
                      {place.reviewsCount} users
                    </span>
                  </div>
                  <div className="sm:col-span-2 flex items-center gap-2 text-sm mt-1">
                    <span className="font-semibold text-gray-400">Price: </span>{" "}
                    <span>{renderPrice(place.priceLevel)}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {place.services.map((service, index) => (
                    <span
                      key={index}
                      className="text-xs font-medium bg-gray-100 text-gray-600 px-3 py-1 rounded-lg capitalize"
                    >
                      {service.replace(/_/g, " ")}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2 min-w-[140px]">
                <button
                  onClick={handleEditClick}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
                >
                  Edit Details
                </button>
                {place.website && place.website !== "No website" && (
                  <a
                    href={place.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center border border-gray-200 hover:border-black hover:bg-black hover:text-white text-gray-700 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
                  >
                    Website
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
