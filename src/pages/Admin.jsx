import { useState } from "react";
import { Link } from "react-router";
import ButtonVegetta from "../components/ButtonVegetta";
import NavBar from "../components/NavBar"

export default function AdminPage() {
  const [formData, setFormData] = useState({
    type: "",
    image: "",
    breed: "",
    gender: "",
    location: "",
    short_description: "",
    long_description: "",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    await fetch("http://localhost:3000/pets", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    setFormData({
      type: "",
      image: "",
      breed: "",
      gender: "",
      location: "",
      short_description: "",
      long_description: "",
    });
  }

  return (
    <div>
      <h2>Admin</h2>

      <div className="addPet">
        <form className="addPet__form" onSubmit={handleSubmit}>
          <div>
            <input
              name="breed"
              placeholder="Breed"
              value={formData.breed}
              onChange={handleChange}
            />
            <input
              name="type"
              placeholder="Type"
              value={formData.type}
              onChange={handleChange}
            />
          </div>
          <div>
            <input
              name="gender"
              placeholder="Gender"
              value={formData.gender}
              onChange={handleChange}
            />
            <input
              name="location"
              placeholder="location"
              value={formData.location}
              onChange={handleChange}
            />
          </div>
          <div>
            <textarea
              name="short_description"
              placeholder="Short description"
              value={formData.short_description}
              onChange={handleChange}
            />
            <textarea
              name="long_description"
              placeholder="Long descrption"
              value={formData.long_description}
              onChange={handleChange}
            />
          </div>
          <input
            name="image"
            placeholder="Billede-URL"
            value={formData.image}
            onChange={handleChange}
          />
          <ButtonVegetta text={"Add to API"} type={"submit"} />
        </form>
      </div>
      <NavBar />
    </div>
  );
}
