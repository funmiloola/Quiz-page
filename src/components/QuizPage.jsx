import { useState, useEffect } from "react";
import Question from "./Question";
import nextButton from '../assets/icons/mi--next.svg'
import CongratulationPage from "./Congratulations";
const APIURL =
  "https://restcountries.com/v3.1/all?fields=name,flags,languages,currency";

export default function QuizPage() {
  const [questions, setQuestions] = useState([]);
  const jamaica = questions[0];
  const zimbabwe = questions[2];
  const pakinstan = questions[40];
  const armenia = questions[42];
  const jamaicaLanguage = jamaica ? Object.values(jamaica.languages.eng) : [];
  const jamaicaOfficialName = jamaica
    ? Object.values(jamaica.name.official)
    : [];
  const zimbabweLanguage = zimbabwe ? Object.values(zimbabwe.name.common) : [];
  const pakinstanName = pakinstan ? Object.values(pakinstan.name.official) : [];
  const armeniaLangauge = armenia ? Object.values(armenia.languages.hye) : [];
  const armeniaName = armenia ? Object.values(armenia.name.official) : [];
  const quizSelection = ["1", "2", "3", "4", "5", "6", "7", "8"];
  const [currentQuestion, setCurrentQuestion] = useState(0);
    const [clickedButton, setClickedButton] = useState(0);
  const [answeredQuestion, setAnsweredQuestion] = useState({});
    const [score, setScore] = useState(0);
    const [answersDisplay,setAnswersDisplay] = useState([])
  const questionsData = [
    {
      question: "What is the currency spent in Jamaica?",
      options: ["dollars", "pounds", "euros", "jamaican-dollars"],
      correctIndex: 3,
      nextBtn:nextButton
    },
    {
      question: "What is the common language spoken in Jamaica?",
      options: ["French", jamaicaLanguage.join(""), "Igbo", "Spanish"],
      correctIndex: 1,
      nextBtn:nextButton
    },
    {
      question: "What is the common name of nigeria?",
      options: [
        "Republic of nigeria",
        "Federal Republic of Nigeria",
        "United Republic of Nigeria",
        "Kingdom of Nigeria",
      ],
        correctIndex: 2,
      nextBtn:nextButton
    },
    {
      question: "What is the official name of Jamaica?",
      options: [
        jamaicaOfficialName,
        "Federal State of Jamaica",
        "CommonWealth of Jamaica",
        "Republic of Jamaica",
      ],
        correctIndex: 0,
      nextBtn:nextButton
    },
    {
      question: "What is the common language spoken in Zimbabwe",
      options: ["French", "English", zimbabweLanguage, "Spanish"],
        correctIndex: 2,
      nextBtn:nextButton
    },
    {
      question: "What is the official name of pakistan",
      options: [
        "Pakistan",
        "Republic of Pakistan",
        pakinstanName,
        "Pakinstan republic",
      ],
        correctIndex: 2,
      nextBtn:nextButton
    },
    {
      question: "What is the official language of Armenia",
      options: ["French", armeniaLangauge, "English", "Spanish"],
        correctIndex: 1,
      nextBtn:nextButton
    },
    {
      question: "What is the official name of Armenia",
      options: [
        "Armenia",
        "Federal Republic of Armenia",
        "Armenian",
        armeniaName,
      ],
        correctIndex: 3,
      nextBtn:nextButton
    },
  ];

  useEffect(() => {
    const fetchCountryDetails = async () => {
      try {
        const response = await fetch(APIURL);
        const details = await response.json();
        setQuestions(details);
      } catch (error) {
        console.log(error);
      }
    };
    fetchCountryDetails();
  }, []);
  function handleQuestionDisplay(index) {
    setCurrentQuestion(index);
      setClickedButton(index);
    }
  function handleAnswer(questionAnsweredIndex, selectedOptionIndex) {
    setAnsweredQuestion((prev) => ({
      ...prev,
      [questionAnsweredIndex]: selectedOptionIndex,
    }));
    if (selectedOptionIndex === questionsData[questionAnsweredIndex].correctIndex) {
      setScore((prev) => prev + 1);
    }
    }
    function handleReset() {
        setAnsweredQuestion({})
        setCurrentQuestion(0)
        setScore(0)
        setClickedButton(0)
        setAnswersDisplay([])
    }
   function displayAnswer() {
  if (!allAnswered) return;

  const wrong = [];
  Object.entries(answeredQuestion).forEach(([qanswered, selectedIndex]) => {
    const questionIndex = Number(qanswered);
    const questions = questionsData[questionIndex];
    if (!questions) return;

    const correctIndex = questions.correctIndex;
    if (selectedIndex !== correctIndex) {
      wrong.push([
        questionIndex,                  
        questions.question,             
        questions.options[correctIndex] 
      ]);
    }
  });

  setAnswersDisplay(wrong);
}
  const allAnswered =
    Object.keys(answeredQuestion).length === questionsData.length;
  return (
    <section className="bg-[#343963] flex flex-col items-center justify-items-center shadow-md h-screen">
      <div className="">
        <ul className="flex items-center justify-center  gap-4 pt-4">
          {quizSelection.map((quiz, index) => (
            <li
              key={index}
              onClick={() => handleQuestionDisplay(index)}
              className={`px-2 rounded-full bg-[#ffffff] text-gray-800 cursor-pointer ${
                clickedButton === index || answeredQuestion[index] !== undefined ? "bg-red-300" : "bg-[#ffffff]"
              }`}
            >
              {quiz}
            </li>
          ))}
        </ul>
        <div>
          {currentQuestion !== null && (
            <Question
                          key={currentQuestion}
                          question={questionsData[currentQuestion].question}
                          options={questionsData[currentQuestion].options}
                          correctIndex={questionsData[currentQuestion].correctIndex}
                          icon={questionsData[currentQuestion].nextBtn}
                          onAnswer={(selectedOptionIndex) =>
                              handleAnswer(currentQuestion, selectedOptionIndex)
                          }
                          answeredIndex={answeredQuestion[currentQuestion]}
                          onClick={() => handleQuestionDisplay(currentQuestion + 1)}
                          disabled={currentQuestion === questionsData.length - 1}
            />
          )}
        </div>
      </div>
      <div >
              <CongratulationPage score={score} allAnswered={allAnswered} handleReset={handleReset}   displayAnswer={displayAnswer}
 answerDisplay={answersDisplay} />
      </div>
    </section>
  );
}
