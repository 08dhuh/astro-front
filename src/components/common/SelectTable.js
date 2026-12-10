export default function SelectTable({ columns, rows, onRowClick }) {
  return (
    <div className="max-h-96 overflow-y-auto">
    <table className="w-full border-collapse border border-gray-300 bg-black text-white">
      <thead>
        <tr className="bg-gray-700">
          {columns.map((col, idx) => (
            <th
              key={idx}
              className={`border border-gray-300 px-4 py-2 sticky top-0 bg-gray-700${col.onClick ? " cursor-pointer" : ""}`}
              onClick={col.onClick}
            >
              {col.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, index) => (
          <tr
            key={index}
            className="hover:bg-gray-600 cursor-pointer"
            onClick={() => onRowClick(row)}
          >
            {columns.map((col, idx) => (
              <td key={idx} className="border border-gray-300 px-4 py-2">{col.render(row)}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  );
}
