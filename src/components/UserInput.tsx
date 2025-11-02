
export default function UserInput({ onChange: handleChange, userInput }: any) {

  return <section id="user-input">
    <div className="input-group">
        <p>
            <label>Intial Investment</label>
            <input type="number" required value={userInput.initialInvestment} onChange={(event: any) => handleChange('initialInvestment', event.target.value) }/>
        </p>
        <p>
            <label>Annual Investment</label>
            <input type="number" value={userInput.annualInvestment} onChange={(event: any) => handleChange('annualInvestment', event.target.value) }/>
        </p>
    </div>
        <div className="input-group">
        <p>
            <label>Expected Return</label>
            <input type="number" value={userInput.expectedReturn} onChange={(event: any) => handleChange('expectedReturn', event.target.value) }/>
        </p>
        <p>
            <label>Duration</label>
            <input type="number" value={userInput.duration} onChange={(event: any) => handleChange('duration', event.target.value) } />
        </p>
    </div>
  </section>;
}