import Nav from './Nav';
import Q1 from './Q1';


import { useState } from "react";


function App()
{
  const [name, setName] = useState("Someone")

  return(
      <div>
        <Nav name={name}/>
        <Q1 onNameChange={setName}/>
      </div>
    )
}

export default App;