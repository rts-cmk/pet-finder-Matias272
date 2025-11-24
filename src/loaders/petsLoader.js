export default async function petsLoader(){
    const res = await fetch("http://localhost:3000/pets");
    return res.json()
}
