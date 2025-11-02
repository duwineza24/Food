import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./addFood.css";

function Food() {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();

  const handlesubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/food", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, image, price, description }),
      });

      console.log("Response status:", res.status);

      if (res.ok) {
        console.log("Food created successfully ✅");

        setName("");
        setImage("");
        setPrice("");
        setDescription("");

        navigate("/display");
      } else {
        alert("Failed to create food item ");
      }
    } catch (err) {
      console.error("Failed to create", err);
    }
  };

  return (
    <div className="food-container">
      <h2>Add New Food</h2>
      <form className="food-form" onSubmit={handlesubmit}>
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          name="name"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br />

        <label htmlFor="image">Image Link:</label>
        <input
          type="text"
          name="image"
          id="image"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
        <br />

        <label htmlFor="price">Price:</label>
        <input
          type="text"
          name="price"
          id="price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <br />

        <label htmlFor="description">Description:</label>
        <input
          type="text"
          name="description"
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <br />

        <button type="submit" className="submit-btn">
          Submit
        </button>
      </form>

      <div className="link-container">
        <Link to="/display" className="display-link">
          Go to display
        </Link>
      </div>
    </div>
  );
}

export default Food;
