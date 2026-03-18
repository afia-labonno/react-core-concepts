import { useState } from "react"

export default function Batsman(){
    const [runs, setRuns] = useState(0);
    const[sixes, setSixes] = useState(0);
    const[fours, setFours] = useState(0);
    const [singles, setSingles] = useState(0);

    const handleSingle =()=>{
        const updatedRuns = runs + 1;
        const updatedSingles = singles+1 ;
        setSingles(updatedSingles);
        setRuns(updatedRuns);
    }

    const handleFour =()=>{
        const updatedRuns = runs + 4;
        const updatedFours = fours+1;
        setFours(updatedFours);
        setRuns(updatedRuns);
    }

     const handleSix =()=>{
        const updatedRuns = runs + 6;
        const updatedSixes = sixes+1;
        setSixes(updatedSixes);
        setRuns(updatedRuns);
    }

    return(
        <div>
            <h3>Player: Bangla Batsman</h3>
            <p><small>Six: {sixes}</small></p>
            <p><small>Four: {fours}</small></p>
            <p><small>Single: {singles}</small></p>

            {
                runs > 50 && <p>You Score: 50</p>
            }
            <h1>Score: {runs}</h1>
            <button onClick={handleSingle}>singles</button>
            <button onClick={handleFour}>four</button>
            <button onClick={handleSix}>six</button>
        </div>
    )
}