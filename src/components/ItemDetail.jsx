import React from 'react';

export default function ItemDetail({ item }) {
  if (!item) return <p>Click an item to see its details.</p>;

  return (
    <section>
      <h2>Details: {item.name}</h2>
      <p>ID: {item.id}</p>
      <p>Price: {item.price === undefined ? 'not set' : `$${item.price.toFixed(2)}`}</p>
    </section>
  );
}