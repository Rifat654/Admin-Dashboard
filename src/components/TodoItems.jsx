import { IoIosCheckmark } from "react-icons/io";
import { FaRegCircle } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

const TodoItems = ({ text, id, isComplete, deleteTodo, togle }) => {

    return (
        <div className='flex items-center my-3 gap-2'>
            <div onClick={() => {
                togle(id)
            }} className="flex items-center  flex-1 px-2 cursor-pointer">
                {/* Icons from React.js icons */}
                <span >

                    {
                        isComplete
                            ? <IoIosCheckmark className="bg-green-700 text-lg text-white rounded-full" />
                            : <FaRegCircle className="text-gray-500 text-lg" />

                    }

                </span>
                <p className={`ml-3 text-lg text-slate-500 ${isComplete ? "line-through" : ""}`}>{text}</p>
            </div>
            <span className="cursor-pointer text-gray-500 text-lg hover:text-red-700 transition-all " onClick={() => { deleteTodo(id) }}> <MdDelete /> </span>
        </div>
    )
}

export default TodoItems
