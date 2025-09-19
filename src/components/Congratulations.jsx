import { useState } from 'react'
import logo from '../assets/icons/confetti_4601410.png'
import closeIcon from '../assets/icons/icons8-cancel-30.png'

export default function CongratulationPage({ score, allAnswered,handleReset }) {
    return (
        <section className={`fixed inset-0 bg-black/80 flex items-center justify-center z-50 ${allAnswered ? 'block':'hidden'}`} > 
            <div className='w-full mx-8 md:mx-0 md:w-1/2 bg-gray-800  rounded-2xl shadow-xl relative'>
                <img src={logo} alt="" className='w-24 h-24' />
                <div className='pl-4 pr-4 md:pl-8 pb-8'>
            <h2 className='text-[#ffffff] text-xl pb-2'>Congrats! You completed the quiz.</h2>
                <p className='text-white pb-2'>You answered { score}/8 correctly</p>
                    <button className='cursor-pointer px-4 py-2 border border-red-300 bg-red-300 rounded-md text-gray-800 font-bold' onClick={handleReset}>Play again.</button>
                    </div>
            </div>
            </section>
    )
}