const ConfirmationDialog = ({isOpen, title, message, onConfirm, onCancel}) => {
    if(!isOpen){
        return null;
    }

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="flex flex-col gap-6 bg-white rounded-xl p-6 w-sm md:w-lg shadow-xl">
                <h2 className="text-2xl font-bold">
                    {title}
                </h2>

                <p className="text-gray-600">
                    {message}
                </p>

                <div className="flex flex-row justify-end gap-3">
                    <button
                        onClick={onCancel}
                        className="px-5 py-2 rounded-lg border bg-red-400 text-white font-semibold hover:bg-red-300 cursor-pointer transition-color duration-300 ease-in-out"
                    >
                        No, I'm Not
                    </button>

                    <button
                        onClick={onConfirm}
                        className="px-5 py-2 rounded-lg bg-[#7657FF] text-white font-semibold hover:bg-[#9386FF] cursor-pointer transition-color duration-300 ease-in-out"
                    >
                        Yes, i Am
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ConfirmationDialog