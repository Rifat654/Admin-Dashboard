import TodoItems from "./TodoItems";
import { useEffect, useRef, useState } from "react";
import DarkMode from "./DarkMode.jsx";

const Todo = () => {

    const [todo, setTodo] = useState(() => {
        const savedTodos = localStorage.getItem("todos");
        return savedTodos ? JSON.parse(savedTodos) : [];
    });

    const inputRef = useRef();

    const add = () => {
        const inputText = inputRef.current.value.trim();

        if (inputText === "") return;

        const newTodo = {
            id: Date.now(),
            text: inputText,
            isComplete: false,
        };

        setTodo((prev) => [...prev, newTodo]);
        inputRef.current.value = "";
    };

    const deleteTodo = (id) => {
        setTodo((prevTodo) => prevTodo.filter((todo) => todo.id !== id));
    };

    const togle = (id) => {
        setTodo((prevTodos) =>
            prevTodos.map((todo) =>
                todo.id === id ? { ...todo, isComplete: !todo.isComplete } : todo
            )
        );
    };

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todo));
    }, [todo]);



    return (
        <div >

            <div className="bg-white text-black dark:bg-gray-900 dark:text-white w-[310px] h-[450px] rounded-2xl shadow-gray-200 shadow p-3" >

                {/* ----------- title ----------- */}
                <div className="flex items-center justify-between ">

                    <h1 className="font-semibold text-3xl">Todo list</h1>
                    {/* dark mode theme component */}
                    <DarkMode />
                </div>

                {/* Input Container */}
                <div className="flex items-center my-5 bg-gray-200 rounded-full px-2">
                    <input
                        ref={inputRef}
                        type="text"
                        placeholder="Add your task"
                        className="px-3 outline-none bg-transparent placeholder:text-gray-400 text-gray-600 placeholder:font-semibold flex-1"
                    />
                    <button
                        onClick={add}
                        className="bg-orange-600 text-gray-200 font-semibold text-[13px] border-none rounded-full w-32 py-2 my-1 cursor-pointer"
                    >
                        Add +
                    </button>
                </div>

                {/* Todo List */}
                <div>
                    {todo.map((item) => (
                        <TodoItems
                            key={item.id}
                            text={item.text}
                            id={item.id}
                            isComplete={item.isComplete}
                            deleteTodo={deleteTodo}
                            togle={togle}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Todo;
