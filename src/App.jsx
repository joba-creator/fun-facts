import {useState} from 'react';

function App(){
  const facts=["Sharks existed before trees",
               "Bananas are berries but strawberries are not",
                "Octopuses have three hearts",
                "Tomatoes are fruits, not vegetables",
                "Cats sleep an average of 15 hours a day",
                "Dolphins can hold their breath underwater for eight to ten minutes"
               ];
             
  const [fact, setFact]=useState("Click the button to view facts");

  const changeFact = () => {
    const randomIndex = Math.floor(Math.random()*facts.length);
    setFact(facts[randomIndex]);
  };
  return(
    <div style={{border:"1px solid black", width:"350px", marginLeft:"10px", padding:"10px",backgroundColor:'lightblue'}}>
     <h1 style={{marginLeft:"80px"}}>Fun facts</h1>
     <p style={{fontSize:"20px", margin:"60px", textAlign:"center"}}>{fact}</p>
     <button onClick={changeFact} style={{border:"1px solid black", backgroundColor:"blue", marginLeft:"120px", color:"white"}}>Change fact</button>
    </div>)
}

export default App; 
