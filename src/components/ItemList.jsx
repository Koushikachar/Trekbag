import Select from "react-select";
import { useState, useMemo } from "react";
import EmptyView from "./EmptyView";
import { useItemStore } from "../Stores/itemStores";

const sortingOptions = [
  {
    label: "Sort by default",
    value: "default",
  },
  { label: "Sort by packed", value: "packed" },
  {
    label: "Sort by unpacked",
    value: "unpacked",
  },
];

export default function ItemList() {
  const items = useItemStore((state) => state.items);
  const deleteItem = useItemStore((state) => state.deleteItem);
  const toggleItem = useItemStore((state) => state.toggleItem);
  const [sortBy, setSortBy] = useState("default");

  const sortedItems = useMemo(
    () =>
      [...items].sort((a, b) => {
        if (sortBy === "packed") {
          return b.packed - a.packed;
        }
        if (sortBy === "unpacked") {
          return a.packed - b.packed;
        }
        return;
      }),
    [items, sortBy]
  );

  return (
    <ul className="item-list">
      {items.length === 0 ? <EmptyView /> : null}
      {items.length > 0 ? (
        <section className="sorting">
          <Select
            onChange={(option) => setSortBy(option.value)}
            defaultValue={sortingOptions[0]}
            options={sortingOptions}
          />
        </section>
      ) : null}
      {sortedItems.map((item) => {
        return (
          <Item
            key={item.name}
            item={item}
            OnDeleteItem={deleteItem}
            OnToggleItem={toggleItem}
          />
        );
      })}
    </ul>
  );
}

function Item({ item, OnDeleteItem, OnToggleItem }) {
  return (
    <li className="item">
      <label>
        <input
          onChange={() => OnToggleItem(item.id)}
          checked={item.packed}
          type="checkbox"
        />
        {item.name}
      </label>
      <button onClick={() => OnDeleteItem(item.id)}>❌</button>
    </li>
  );
}
