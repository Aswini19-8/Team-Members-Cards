import { useState } from 'react'
import avatar from "./avatar.jpeg";
import girl from  "./girl.jpg";
import boy from "./boy.jpg";
import "./App.css";
import Team from './Components/TeamMember'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <h1 style={{color:"tomato"}}>Team Member Cards</h1>
     <div style={{display:"flex",flex:"wrap"}}>
    <Team name={"Aswini"} role={"SD"} skills={["1.html","2.css","3.JS","4.python","5.ReactJs"]} image={avatar}></Team>
    <Team name={"Pavani"} role={"SDE"} skills={["1.html","2.css","3.JS","4.python"]} image={girl}></Team>
    <Team name={"Bhavani"} role={"SE"} skills={["1.html","2.css","3.JS","4.java"]} image={boy}></Team>
    </div>
      {/* <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p> */}
    </>
  )
}

export default App
