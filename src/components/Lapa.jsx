import React, { useState } from "react";
import hand from './../assets/paw-print.svg'
const Lapa = ({ title, answer,  }) => {
  const [LapaOpen, setLapaOpen] = useState(false);

  return (
    <div className="py-2 my-4 bg-[#C5E8EE] rounded-xl">
      <button
        onClick={() => setLapaOpen(!LapaOpen)}
        className="flex justify-between gap-3  text-center w-full  px-4 py-3 "
      >
        <span className="text-center">{title}</span>
        <img
          className=""
          src={hand}
        >
        </img>
      </button>
      <div
        className={`grid overflow-hidden transition-all duration-300 ease-in-out text-slate-600 text-sm ${
          LapaOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="text-sm overflow-hidden py-1 px-4" >{answer}</div>
      </div>
    </div>
  );
};

export default Lapa;
