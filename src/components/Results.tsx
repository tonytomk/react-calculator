import { calculateInvestmentResults, formatter } from "../util/investment";


export default function Results({ userInput }: any) {

    var results = calculateInvestmentResults(userInput);
    console.log(results);
    return (
        <>
            <table id="result">
                <thead>
                    <tr>
                        <th>Year</th>
                        <th>Interest Earned</th>
                        <th>End of Year Value</th>
                        <th>Annual Investment</th>
                    </tr>
                </thead>
                <tbody>
                    {results.map((result) => (
                        <tr key={result.year}>
                            <td>{result.year}</td>
                            <td>{formatter.format(result.interest)}</td>
                            <td>{formatter.format(result.valueEndOfYear)}</td>
                            <td>{formatter.format(result.annualInvestment)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>


        </>
    );
}