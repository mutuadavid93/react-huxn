import { useState } from "react";

const ShoppingList = () => {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // If no name or quantity is provided, do nothing
    if (!name || quantity <= 0) return;

    // Otherwise, prepare the DTO (Data Transfer Object) for the new item
    const newItem = {
      name: name,
      quantity: parseInt(quantity)
    };

    // Otherwise, add the item to the list
    setItems((prevItems) => [...prevItems, newItem]);

    // Reset form fields
    setName("");
    setQuantity("");
  };

  return (
    <div>
      <h1>Shopping List</h1>

      <form action="" onSubmit={handleSubmit}>
        {/* || Prepare item for submission */}
        <input
          type="text"
          name="name"
          value={name}
          placeholder="Item name"
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          name="quantity"
          value={quantity}
          placeholder="Quantity"
          onChange={(e) => setQuantity(e.target.value)}
        />
        <button type="submit">Add Item</button>
      </form>

      {/* || Display shopping list items */}
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {item.name} : {item.quantity}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ShoppingList;
