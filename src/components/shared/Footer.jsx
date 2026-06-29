const Footer = () => {
  const date =  new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  return (
    <div className="w-full bg-gray-600 flex p-6 justify-center items-center text-center text-white tracking-wider md:tracking-widest font-semibold">
      <h1>
        @ Assignment Frontend Bootcamp | Kevin Petersen | 2602136713 | {date}
      </h1>
    </div>
  )
}

export default Footer