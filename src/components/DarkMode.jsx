import { MdLightMode } from "react-icons/md";
import { IoMdMoon } from "react-icons/io";

import { useState, useEffect } from "react"

const DarkMode = () => {

  const [dark, setDark] = useState(
    () => localStorage.getItem("theme") === "dark"
  );
  useEffect(() => {
    const root = document.documentElement;

    if (dark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <div>
      <button onClick={() => setDark((prev) => !prev)} className="bg-slate-600 p-[3px] rounded-full text-white cursor-pointer">{
        dark ? <MdLightMode /> : <IoMdMoon />


      }</button>
    </div>
  )
}

export default DarkMode
