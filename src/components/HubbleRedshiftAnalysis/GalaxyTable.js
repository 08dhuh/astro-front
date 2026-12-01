"use client";

import { useState } from "react";
import SelectTable from "../common/SelectTable";

export default function GalaxyTable({ galaxies, setSelectedGalaxy }) {
  const [isOpen, setIsOpen] = useState(true);
  const columns = [
    { label: "Galaxy ID", render: (galaxy) => galaxy.id },
    { label: "RA", render: (galaxy) => galaxy.ra },
    { label: "DEC", render: (galaxy) => galaxy.dec },
    { label: "Apparent Magnitude (B-band)", render: (galaxy) => galaxy.flux_b },
  ];

  return (
    <div className="overflow-x-auto p-4 relative">
      <button
        className="flex items-center gap-2 text-xl font-semibold mb-4 bg-gray-800 text-white px-4 py-2 rounded cursor-pointer hover:bg-gray-700"
        onClick={() => setIsOpen(!isOpen)}
      >
        Galaxy Hotlist {isOpen ? "▲" : "▼"}
      </button>

      {isOpen && (
        <SelectTable
          columns={columns}
          rows={galaxies}
          onRowClick={setSelectedGalaxy}
        />
      )}
    </div>
  );
}
