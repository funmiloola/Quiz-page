export default function AnswerSection({answeredDisplay}) {
    return (
        <div className={ `w-[80%] py-3 mx-8 md:mx-0  px-4 md:w-full bg-gray-800  rounded-2xl shadow-xl relative  ${answeredDisplay.length <=0 ? 'hidden':'block'}` }>
           {answeredDisplay.length > 0 && (
                <ul className="text-white text-xs md:text-base">{answeredDisplay.map(([questionIndex, question, correct], i) => (
                    <li key={i}>
                       <p>Q{questionIndex + 1}: {question}</p>
    <p>Correct Answer: <span className="text-transform: uppercase">{correct}</span></p>
                    </li>
                ))}</ul>
            ) }   
        </div>
    )
}