export default function ImagePopulation({pokeListPassed, pokeUrlListPassed = [], randomFunction, handleScore}){
    return<ul>
            {pokeUrlListPassed.map((pokeUrl, index) => {
                return <li key={pokeUrl}>
                        <img src={pokeUrl} id={pokeUrl} onClick={(e) =>{
                            randomFunction()
                            handleScore(e.target.id)
                        } }/>
                    </li>
            })}
        </ul>
}