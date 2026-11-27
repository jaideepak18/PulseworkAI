import Mobile from "./components/Mobile";
import Watches from "./components/Watches";

// function App(){
// return(
//   <>
//   <h1>SEESHO</h1>
//   <h2>Shopping</h2>
//   <div>
//     <Watches/>
//     <br></br>
//     <Mobile/>
//   </div>
//   </>
// )
// }
import { useState } from "react";
function App(){
  let[student,setStudent] = useState("Roshini")
  let[age,setAge] = useState("20")

  let name = "JAI DEEPAK";

  function Change(){
    setAge("22")
    setStudent("Juu")
    name = "Juweriya";
    console.log(name);
  }
  return(
    <>
      <h1>{student}</h1>
      <h1>{name}</h1>
      <h1>{age}</h1>
      <button onClick={Change}>Change Name</button>
      
    </>
  )
}



export default App;