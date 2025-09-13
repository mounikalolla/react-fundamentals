import "./App.css"
import { useState } from "react"
function App() {
  const [count, setCount] = useState(0)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const handleIncrement = () => {
    setCount((prevCount) => prevCount + 1)
    console.log(count)
  }
  const handleClick = () => {
    console.log("you clicked the button")
    alert("you clicked the button")
  }

  {/*}  const handleEmail=(event)=>{
    setEmail(event.target.value)
}
const handlePassword=(event)=>{
  setPassword(event.target.value)
}*/}
  const [formData, setformData] = useState({
    email: "",
    password: ""
  }
  )
  const handleChange = (event) => {
    // console.log(event.target.name)
    //console.log(event.target.value)
     setformData({
      ...formData,
      [event.target.name]:event.target.value
     })
  }
  const handleSubmit = (event) => {
    event.preventDefault();
    alert(`email:${formData.email}\npassword: ${formData.password} \nyou are logged in`)

  }

  return (
    <div>
      <p>{count}</p>
      <button onClick={handleIncrement}>Increment</button>
      <form onSubmit={handleSubmit}>
        <p>i am a button</p>
        <input type="text" name="email" placeholder="enter your email" onChange={handleChange} />
        <input type="text" name="password" placeholder="enter your password" onChange={handleChange} />
        <button type="submit"onClick={handleSubmit}>Login</button>
      </form>
    </div>
  )
}

export default App
