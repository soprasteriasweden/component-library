import * as React from "react";
import { Table } from "./Table";
import { TableDeleteCell } from "./TableDeleteCell";

export default {
  title: "Components/Table/TableDeleteCell",
  component: TableDeleteCell,
};

export const DeleteRow = () => {
  const [items, setItems] = React.useState(["Ärende 123", "Ärende 456"]);

  return (
    <Table>
      <thead>
        <tr>
          <th scope="col">Ärende</th>
          <th scope="col" className="text-center">
            Åtgärd
          </th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item}>
            <td>{item}</td>
            <TableDeleteCell
              ariaLabel={`Ta bort ${item}`}
              onClick={() =>
                setItems((currentItems) =>
                  currentItems.filter((currentItem) => currentItem !== item),
                )
              }
            />
          </tr>
        ))}
      </tbody>
    </Table>
  );
};
