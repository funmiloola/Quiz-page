import { useState } from "react";
import closeIcon from "../assets/icons/icons8-cancel-30.png"; 
import markedIcon from "../assets/icons/icons8-tick-box.svg"; 
export default function Question({ question, options,correctIndex,icon,onAnswer,answeredIndex,onClick,disabled }) {
    return (
        <section className="">
            <div className="">
                <h3 className="font-semibold pb-2 text-[#ffffff] pt-8 text-center">{question}</h3>
      <ul className="grid grid-rows-4 md:flex gap-4 md:gap-6 items-center justify-items-center pt-4">
        {options.map((option, index) => (
          <li key={index} className="  ">
            <button
              onClick={() => onAnswer(index)}
              disabled={answeredIndex !== undefined}
              className={`py-2 px-2 flex items-center gap-2 justify-center cursor-pointer  text-gray-100 bg-gray-800 rounded-md ${
                  answeredIndex===index && index !== correctIndex
                  ? "bg-red-300 "
                  : "bg-gray-300"
              }`}
            >
              {option}
              {answeredIndex !== undefined && index === correctIndex && <img src={markedIcon} alt="" />}
              {answeredIndex === index && index !== correctIndex && 
                <img src={closeIcon} alt="icon" className="w-4 h-4" />
              }
            </button>            
          </li>
        ))}
            <li onClick={onClick}><button className="p-2 flex items-center cursor-pointer  text-gray-100 bg-gray-800 rounded-md disabled:bg-gray-500 disabled:text-gray-800" disabled={disabled}>Next<img src={icon} alt="" /></button></li>
                </ul>
                
    </div>
    </section>        
  );
}