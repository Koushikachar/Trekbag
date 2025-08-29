import React from "react";

export default function Counter({ numberOfItemsPacked, TotalNumberOfItems }) {
  return (
    <p>
      <b>{numberOfItemsPacked}</b>/{TotalNumberOfItems} items packed
    </p>
  );
}
