import Watches from "./components/Watches";
import Card from "./components/Card";
import Mobile from "./components/Mobile";
import { useState } from "react";

function App() {

  // let name = "Mithran";

  let[age, setAge] = useState("18");

  function Change() {
    
    setAge("70");
    // console.log(name);
  }
  return (
    <>
    <h1>{age}</h1>
      {/* <h1>{name}</h1> */}
      <button onClick={Change}>Change Name</button>

    </>
  )
}

export default App;