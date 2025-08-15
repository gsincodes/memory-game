import { useEffect, useState } from 'react'
import './App.css'
import ImagePopulation from './components/ImagePopulation';
import Score from './components/Score';

function App() {
  
  const [pokeList, setPokeList] = useState([]);
  const [pokeUrlList, setPokeUrlList] = useState([]);
  const [score, setScore] = useState(0);
  const [uniqueKeys, setUniqueKeys] = useState(new Set());
  const [highScore, setHighScore] = useState(0);

  useEffect(
    () => {
      async function getResults(){
        let results = await dataFetcher('');
        const names = results.map((item) => item.name);
        // console.log('called from useEffect get results -> ', names);
        setPokeList(names);
        pokeHandle(names);
      }
      getResults();
    },[]
  );


  async function pokeHandle(pokeList){
    const pokeUrlListReturned = await Promise.all(
      pokeList.map(async (pokemon) => {
        const pokeUrl = await dataFetcher(pokemon);
        return pokeUrl;
      })
    );
    const pokeUrlList = randomUrls(pokeUrlListReturned);
    // console.log(pokeUrlList);
    setPokeUrlList(pokeUrlList);
  }
  

  async function dataFetcher(pokemon) {

    try{
      const dataFetched = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`, {mode: 'cors'});
      const dataTransformed = await dataFetched.json();
      // console.log(dataTransformed);
      if(pokemon === ''){
        return dataTransformed.results;
      }
      return dataTransformed.sprites.front_default;
    }

    catch(error){
      console.log('Error fetching Pokemon:', error);
      return null;
    }

  }
  
  function randomUrls(arr){
    for(let i = arr.length-1; i > 0; i--){
      const randomIndex = Math.floor(Math.random() * (i+1));
      const a = arr[randomIndex];
      arr[randomIndex] = arr[i];
      arr[i] = a;
    }
    return arr.slice(0, 10);
  }


  let uniqueKeyStorage = new Set(uniqueKeys);

  function handleScore(key){

    if(!uniqueKeyStorage.has(key)){
      uniqueKeyStorage.add(key);
      setUniqueKeys(uniqueKeyStorage);
      setScore(uniqueKeyStorage.size);
    }
    else{
      const maxHighScore = Math.max(highScore, score);
      setHighScore(maxHighScore);
      uniqueKeyStorage.clear();
      setUniqueKeys(new Set());
      setScore(0);
    }
  }

  return<>
    <div id='header'>Memory Game</div>
    
    <div id='content'>
      <div id='content-header'>
        <Score scoreNo = {score} highScore = {highScore}/>
      </div>

      <div id='image-container'>
        <ImagePopulation pokeListPassed = {pokeList} pokeUrlListPassed = {pokeUrlList} randomFunction = {() => pokeHandle(pokeList)} handleScore = {(key) => handleScore(key)}/>
      </div>
      
    </div>
    <div id='footer'>gsincodes 2025</div>
  </>

}

export default App;
