import { useState } from "react";
import { Link, useLoaderData } from "react-router";
import ButtonVegetta from "../components/ButtonVegetta";
import Buttons from "../components/Buttons";
import PetCard from "../components/PetCard";

export default function AdminPage() {
  const initialPetsData = useLoaderData();
  const [petsData, setPetsData] = useState(initialPetsData);
  const [editingId, setEditingId] = useState(null);
  const [showModal, setShowModal] = useState(false);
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

    if (editingId) {
      // Update existing pet
      await fetch(`http://localhost:3000/pets/${editingId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      setPetsData(
        petsData.map((pet) =>
          pet.id === editingId ? { ...formData, id: editingId } : pet
        )
      );
      setEditingId(null);
    } else {
      // Create new pet
      const response = await fetch("http://localhost:3000/pets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const newPet = await response.json();
      setPetsData([...petsData, newPet]);
    }

    setShowModal(false);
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

  async function handleDelete(petId) {
    if (confirm("Are you sure you want to delete this pet?")) {
      await fetch(`http://localhost:3000/pets/${petId}`, {
        method: "DELETE",
      });
      setPetsData(petsData.filter((pet) => pet.id !== petId));
    }
  }

  function handleEdit(pet) {
    setEditingId(pet.id);
    setFormData({
      type: pet.type,
      image: pet.image,
      breed: pet.breed,
      gender: pet.gender,
      location: pet.location,
      short_description: pet.short_description,
      long_description: pet.long_description,
    });
    setShowModal(true);
  }

  function handleCancel() {
    setEditingId(null);
    setShowModal(false);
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
    <div className="admin">
      <h2 className="admin__title">Admin Panel</h2>
      <button 
        className="admin__add__btn"
        onClick={() => {
          setShowModal(true);
          setEditingId(null);
          setFormData({
            type: "",
            image: "",
            breed: "",
            gender: "",
            location: "",
            short_description: "",
            long_description: "",
          });
        }}
      >
        + Add New Pet
      </button>
      <div className="pets">
        <ul className="pet__ul">
          {petsData.map((pet) => {
            return (
              <div className="admin__petCard" key={pet.id}>
                <li>
                  <PetCard className={"admin"} pet={pet} />
                </li>
                <button 
                  className="admin__pet__btn edit"
                  onClick={() => handleEdit(pet)}
                >
                  Edit Pet
                </button>
                <button 
                  className="admin__pet__btn delete"
                  onClick={() => handleDelete(pet.id)}
                >
                  Delete
                </button>
              </div>
            );
          })}
        </ul>
      </div>

      {showModal && (
        <div className="modal__overlay" onClick={handleCancel}>
          <div className="modal__content" onClick={(e) => e.stopPropagation()}>
            <button className="modal__close" onClick={handleCancel}>×</button>
            <form className="addPet__form" onSubmit={handleSubmit}>
              <h3>{editingId ? "Edit Pet" : "Add New Pet"}</h3>
              <div>
                <input
                  name="breed"
                  placeholder="Breed"
                  value={formData.breed}
                  onChange={handleChange}
                  required
                />
                <input
                  name="type"
                  placeholder="Type"
                  value={formData.type}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <input
                  name="gender"
                  placeholder="Gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                />
                <input
                  name="location"
                  placeholder="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <textarea
                  name="short_description"
                  placeholder="Short description"
                  value={formData.short_description}
                  onChange={handleChange}
                  required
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
                required
              />
              <div className="form__buttons">
                <ButtonVegetta text={editingId ? "Update Pet" : "Add to API"} type={"submit"} />
                <button 
                  type="button" 
                  onClick={handleCancel}
                  className="admin__pet__btn cancel"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Link to={"/"}>
        <Buttons
          className={"home_btn"}
          src={<img src="/src/assets/img/icons/home.svg" alt="home" />}
        />
      </Link>
    </div>
  );
}
