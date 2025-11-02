import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./displayFood.css";
import { useNavigate } from "react-router-dom";

function DisplayFood() {
  const navigate = useNavigate();

  const [food, setFood] = useState([]);
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [updateId, setUpdateId] = useState("");
  const [update, setUpdate] = useState(false);

  const GetAllFood = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/food");
      const data = await res.json();
      setFood(data.data);
    } catch (err) {
      console.error("Error fetching food:", err);
    }
  };

  const deleteFood = async (id) => {
    if (!window.confirm("Are you sure you want to delete?")) return;

    try {
      await fetch(`http://localhost:5000/api/food/${id}`, {
        method: "DELETE",
      });
      GetAllFood();
    } catch (err) {
      console.error("Failed to delete", err);
    }
  };

  const Logout = async () => {
    try {
      await fetch("http://localhost:5000/api/user/logout", {
        method: "POST",
      });
      alert("Logged out successfully");
      navigate("/login");
    } catch (err) {
      console.error("Failed to logout", err);
    }
  };

  const updateFood = (id, name, image, price, description) => {
    setUpdate(true);
    setUpdateId(id);
    setName(name);
    setImage(image);
    setPrice(price);
    setDescription(description);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch(`http://localhost:5000/api/food/${updateId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, image, price, description }),
      });
      GetAllFood();
      setUpdate(false);
      alert("Updated successfully");
    } catch (err) {
      console.error("Failed to update", err);
    }
  };

  useEffect(() => {
    GetAllFood();
  }, []);

  return (
    <div className="food-container">
      {update && (
        <form className="update-form" onSubmit={handleSubmit}>
          <h3>Update Food Item</h3>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
          <button type="submit">Update</button>
        </form>
      )}

      <div>
        <button onClick={Logout}>Logout</button>
      </div>

      <div className="food-grid">
        {food && food.length > 0 ? (
          food.map((f) => (
            <div key={f._id} className="food-card">
              <img src={f.image} alt={f.name} className="food-image" />
              <h4>{f.name}</h4>
              <p className="food-price">${f.price}</p>
              <p className="food-description">{f.description}</p>
              <div className="food-actions">
                <button
                  onClick={() =>
                    updateFood(f._id, f.name, f.image, f.price, f.description)
                  }
                >
                  Update
                </button>
                <button onClick={() => deleteFood(f._id)}>Delete</button>
                <button onClick={() => navigate(`/comment/${f._id}`)}>
                  Comment
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>Loading food items...</p>
        )}
      </div>

      <Link to="/addFood">
        <button className="add-food-btn">Add Food</button>
      </Link>
    </div>
  );
}

export default DisplayFood;
