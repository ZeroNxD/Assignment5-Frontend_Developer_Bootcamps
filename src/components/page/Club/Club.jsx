import { useEffect, useState } from "react";
import ListClub from "./Components/ListClub";
import GridClub from "./Components/GridClub";
import ClubMenu from "./Components/ClubMenu";
import { products } from "../../../data/data";

const Club = () => {
  const [view, setView] = useState(
    () => localStorage.getItem("clubView") || "grid"
  );
  const [sortOrder, setSortOrder] = useState(
    () => localStorage.getItem("sortOrder") || "asc"
  );

  useEffect(() => {
    localStorage.setItem("clubView", view)
  }, [view])

  useEffect(() => {
    localStorage.setItem("sortOrder", sortOrder)
  }, [sortOrder])

  const sortedProducts = [...products].sort((a, b) => 
      sortOrder === "asc"
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
  );

  return (
    <div className="flex flex-col gap-10 pt-30 p-8 items-center justify-center">
      <h1 className="font-bold text-2xl md:text-3xl">Our Avaiable Clubs</h1>
      <ClubMenu view={view} setView={setView} sortOrder={sortOrder} setSortOrder={setSortOrder} />
      {view === "list" && <ListClub products={sortedProducts}/>}
      {view === "grid" && <GridClub products={sortedProducts}/>}
    </div>
  )
}

export default Club