export default async function petDetailLoader({ params }) {
    const id = params.petId;
    const res = await fetch(`http://localhost:3000/pets/${id}`);
    return res.json();
}