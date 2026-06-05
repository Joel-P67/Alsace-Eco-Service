// FrontEnd/src/components/Table/Table.jsx

import "./Table.scss";

export default function Table({
  columns = [],
  data = [],
  caption,
}) {
  return (
    <div className="table-wrapper">
      <table className="table">
        {caption && (
          <caption className="table__caption">
            {caption}
          </caption>
        )}

        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td key={`${rowIndex}-${cellIndex}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}