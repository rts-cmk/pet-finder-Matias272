import { useLoaderData, Link } from "react-router";
import Header from "../components/Header";
import NavBar from "../components/NavBar";
import PetCard from "../components/PetCard";
export default function Home() {
  const { pets: petsData, user } = useLoaderData();
  const categories = ["cats", "dogs", "birds", "other"];
  console.log(petsData);

  return (
    <div className="homepage_wrapper">
      <Header user={user} />
      <ul className="categories__ul">
        {categories.map((category) => {
          return (
            <li key={category}>
              <button className="category">{category}</button>
            </li>
          );
        })}
      </ul>
      <div className="pets">
        <ul className="pet__ul">
          {petsData.map((pet) => {
            return (
              <li>
                <PetCard heart={true} pet={pet} />
              </li>
            );
          })}
        </ul>
      </div>
      <NavBar />
    </div>
  );
}
