import { useState } from "react";
import Header from "./components/Header"
import UserInput from "./components/UserInput"
import Results from "./components/Results";
import ResultsGrid from "./components/ResultsGrid";

function App() {
      const [userInput, setUserInput] = useState({
        initialInvestment: 10000,
        annualInvestment: 1200,
        expectedReturn: 6,
        duration: 10,
    });
     const inputIsValid = userInput.duration >= 1;
        function handleChange(inputIdentifier: string, newValue: any) {
        setUserInput((prevInput: any) => {
            return {
                ...prevInput,
                [inputIdentifier]: +newValue,
            };
        }   
        );
       
    }
  return (
    <>
    <Header ></Header>
    <UserInput onChange={handleChange} userInput={userInput}></UserInput>
    {inputIsValid &&  <ResultsGrid userInput={userInput}></ResultsGrid>}
    {!inputIsValid && <p className="center">Please enter a valid duration (minimum 1 year)</p>}
    {inputIsValid &&   <Results userInput={userInput}></Results>}

   </>
  )
}

export default App
