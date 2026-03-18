
import './App.css'
import Batsman from './Batsman';
import Counter from './Counter';

function App() {

  function handleClick(){
    alert(`I'm Clicked`);
  }

  //mostly used type
  const handleClick3 = () =>{
    alert("Clicked 3");
  }

  const handleAdd5 = (num)=>{
    const newNum = num + 5 ;
    alert(newNum);
  }
  

  return (
    <>
      <h3>Vite + React</h3>
      <Batsman></Batsman>
      <Counter></Counter>


      {/* <button onClick='handleClick()'>Click Me</button> */}

      {/* function calling- 1 */}
      <button onClick={handleClick}>Click Me</button>

      {/* function calling- 2 */}
      <button onClick={function handleClick2(){
        alert('Clicked 2');
      }}>Click Me 2</button>

      {/* function calling- 3 ----> mostly used type */}
      <button onClick={handleClick3}>Click Me 3</button>

      {/* function calling- 4 */}
      <button onClick={()=> alert ('Click 4')}>Click Me 4</button>

      {/* function a Parameter thakle*/}
      <button onClick={()=>handleAdd5(20)}>Click Add 5</button>
    </>
  )
}

export default App
