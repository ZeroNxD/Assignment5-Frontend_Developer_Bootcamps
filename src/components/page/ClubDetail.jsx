import { useNavigate, useParams } from "react-router-dom"
import { products } from "../../data/data";
import NotFound from "./NotFound";
import { IoChevronBackCircleSharp } from "react-icons/io5";
import { MdOutlineEventNote } from "react-icons/md";
import { HiCalendarDateRange } from "react-icons/hi2";
import { BiSolidParty } from "react-icons/bi";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import ConfirmationDialog from "../shared/ConfirmationDialog";

const ClubDetail = () => {
    const navigate = useNavigate();
    const { clubId } = useParams();
    const selectedClub = products.find((product) => product.id === clubId);
    const [showDialog, setShowDialog] = useState(false);
    const [joinedClubs, setJoinedClubs] = useState(() => {
      const saved = localStorage.getItem("joinedClubs");
      return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
      localStorage.setItem("joinedClubs", JSON.stringify(joinedClubs))
    }, [joinedClubs]);

    if(!selectedClub){
      return (
        <NotFound />
      )
    };

    const isJoined = joinedClubs.includes(selectedClub.id);
    const handleJoin = () => {
      if(isJoined){
        return;
      }
      setJoinedClubs((prev) => [...prev, selectedClub.id]);
      setShowDialog(false);
      toast.success(
        `Successfully Joined ${selectedClub.name}`
      )
      navigate("/Club");
    };

    return (
      <div className="flex flex-col gap-8 lg:gap-12 items-center justify-center pt-30 p-20">
        <button onClick={() => navigate("/Club")} className="flex flex-row gap-2 md:gap-4 lg:gap-6 px-6 py-2 cursor-pointer rounded-xl self-center lg:self-start items-center justify-center bg-[#7657FF] text-white font-semibold hover:bg-[#9386FF] transition-color duration-300 ease-in-out">
          <IoChevronBackCircleSharp size={28}/>
          <p className="text-sm lg:text-lg font-bold">Back to Club List</p>
        </button>

        <img src={selectedClub.image} alt={selectedClub.name} className="w-84 lg:w-124 lg:h-84 rounded-lg"/>
        
        <div className="flex flex-col gap-2 md:gap-4 items-center">
            <h1 className="font-bold text-2xl lg:text-3xl">{selectedClub.name}</h1>
            <p className="w-full max-w-xl text-center text-base lg:text-xl">{selectedClub.description}</p>
        </div>

        <div className="flex flex-col gap-4 md:gap-6 w-full max-w-3xl items-center justify-center">
            <div className="flex flex-row gap-4 md:gap-8 items-center justify-center">
                <BiSolidParty size={28}/>
                <h1 className="text-xl lg:text-3xl font-bold">Upcoming Events</h1>
                <BiSolidParty className="-scale-x-100" size={28}/>
            </div>

            <div className="flex flex-col gap-6 w-full max-w-xl">
                {selectedClub.event.map((event) => (
                  <div key={event.name} className="flex flex-row gap-3 md:gap-6 p-3 md:p-5 rounded-lg border-2 shadow-md hover:shadow-lg hover:bg-gray-200/20 transition-all duration-300 ease-in-out">
                      <div className="bg-yellow-200/30 shrink-0 flex items-center justify-center w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-xl ">
                          <MdOutlineEventNote className="w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20"/>
                      </div>

                      <div className="flex flex-col flex-1">
                        <h1 className="text-sm md:text-lg lg:text-2xl font-bold">{event.name}</h1>
                        <div className="flex flex-row gap-2 text-xs lg:text-base items-center font-bold ml-auto mt-auto bg-gray-500 text-gray-100 px-4 py-2 rounded-full">
                            <HiCalendarDateRange className="w-4 h-4 md:w-5 md:h-5 shrink-0"/>
                            <p className="whitespace-nowrap text-xs md:text-sm">{new Date(event.date).toLocaleDateString("en-GB", {
                                  day: "numeric",
                                  month: "long",
                                  year: "numeric",
                                })}
                            </p>
                        </div>
                      </div>
                  </div>
                ))}
            </div>
        </div>
        
        {isJoined ? (
            <button disabled className="px-8 py-3 rounded-xl font-bold bg-gray-400 text-white cursor-not-allowed">
                You have joined this club!
            </button>
          ) : (
            <button onClick={() => setShowDialog(true)} className="px-8 py-3 rounded-xl cursor-pointer bg-[#7657FF] text-white font-bold hover:bg-[#9386FF] transition-color duration-300 ease-in-out">
                Join the Club!
            </button>
          )
        }

        <ConfirmationDialog
          isOpen={showDialog}
          title="Join Club Confirmation"
          message={`Are you sure you want to join ${selectedClub.name}?`}
          onCancel={() => setShowDialog(false)}
          onConfirm={handleJoin}
        />
      </div>
    )
}

export default ClubDetail