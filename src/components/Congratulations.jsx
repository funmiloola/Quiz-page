import { useState } from 'react'
import logo from '../assets/icons/confetti_4601410.png'
import closeIcon from '../assets/icons/icons8-cancel-30.png'
import AnswerSection from './Answer'
export default function CongratulationPage({ score, allAnswered,handleReset,displayAnswer,answerDisplay }) {
    return (
        <section className={`fixed inset-0 bg-black/80 flex items-center justify-center z-50 ${allAnswered ? 'block' : 'hidden'}`} > 
            <div className='flex flex-col lg:flex-row items-center gap-10 lg:gap-6'>
            <div className='w-[80%] mx-8 md:mx-0 md:w-full bg-gray-800  rounded-2xl shadow-xl relative'>
                <img src={logo} alt="" className='w-24 h-24' />
                <div className='pl-4 pr-4 md:pl-8 pb-14'>
            <h2 className='text-[#ffffff] text-xl pb-2'>Congrats! You completed the quiz.</h2>
                    <p className='text-white pb-2'>You answered {score}/8 correctly</p>
                    <div className='flex flex-col md:flex-row md:items-center gap-5'>
                    <button className='cursor-pointer px-4 py-2 border border-red-300 bg-red-300 rounded-md text-gray-800 font-bold' onClick={handleReset}>Play again.</button>
                        <button onClick={displayAnswer} className='cursor-pointer px-4 py-2 border rounded-md border-gray-300 bg-gray-300 text-gray-800 font-bold'>Show Answers</button>
                        </div>
                </div>
            </div>
                <AnswerSection answeredDisplay={answerDisplay} />
                </div>
            </section>
    )
}