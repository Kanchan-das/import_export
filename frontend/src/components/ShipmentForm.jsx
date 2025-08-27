import React, { useState } from "react";


const ShipmentForm = () => {
  const [formData, setFormData] = useState({
    productType: "",
    quantity: "",
    origin: "",
    destination: "",
    transportMode: "",
    pickupDate: "",
    deliveryDate: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/shipments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    if (res.ok) {
      alert("Shipment created!");
      // Reset form or redirect as needed
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create Shipment</h2>
      <input
        name="productType"
        placeholder="Product Type (e.g., Iron fines)"
        value={formData.productType}
        onChange={handleChange}
        required
      />
      <input
        name="quantity"
        type="number"
        placeholder="Quantity"
        value={formData.quantity}
        onChange={handleChange}
        required
      />
      <input
        name="origin"
        placeholder="Origin (State/Country)"
        value={formData.origin}
        onChange={handleChange}
        required
      />
      <input
        name="destination"
        placeholder="Destination (State/Country)"
        value={formData.destination}
        onChange={handleChange}
        required
      />
      <select
        name="transportMode"
        value={formData.transportMode}
        onChange={handleChange}
        required
      >
        <option value="">Select Transport Mode</option>
        <option value="truck">Truck</option>
        <option value="ship">Port Cargo Ship</option>
      </select>
      <input
        name="pickupDate"
        type="date"
        value={formData.pickupDate}
        onChange={handleChange}
        required
      />
      <input
        name="deliveryDate"
        type="date"
        value={formData.deliveryDate}
        onChange={handleChange}
        required
      />
      <button type="submit">Create Shipment</button>
    </form>
  );
};

export default ShipmentForm;
