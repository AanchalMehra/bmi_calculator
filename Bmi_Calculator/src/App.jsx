import { useState , useEffect} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState("");
  const [category,setCategory]=useState("");
  const [result,setResult]=useState(false);

  const calculateBMI=()=>{
           if (!weight || !height) {
           alert("Please enter both height and weight");
           return; 
           }
          let heightInMeters=Number(height)/100
          let bmiValue=(Number(weight)/ (heightInMeters* heightInMeters)).toFixed(2)
          setBmi(bmiValue)
          localStorage.setItem("height",height)
          localStorage.setItem("weight",weight)
          let cat=""
          if (bmiValue < 18.5) {
            cat="Underweight"
          } 
          else if (bmiValue <= 24.9) {
            cat="Normal Weight"
          }
           else {
            cat="Overweight"
            
          }
          setCategory(cat);
          localStorage.setItem("bmi",bmiValue)
          localStorage.setItem("category",cat)
         setResult(true);

  }

  useEffect(()=>{
    const savedHeight= localStorage.getItem("height")
    const savedWeight=localStorage.getItem("weight")
    const savedBmi= localStorage.getItem("bmi")
    const savedCategory=localStorage.getItem("category")
    if(savedHeight) setHeight(savedHeight)
    if (savedWeight) setWeight(savedWeight);
    if (savedBmi) setBmi(savedBmi);
    if (savedCategory) setCategory(savedCategory);
    if(savedBmi &&savedCategory){
      setResult(true);
    }
  },[])

  const clearStorage =()=>{
    localStorage.removeItem("height")
    localStorage.removeItem("weight")
    localStorage.removeItem("bmi")
    localStorage.removeItem("category")
    setWeight("");
    setHeight("");
    setBmi("");
    setCategory("");
    setResult(false);
  }

  return (
    <>
    <div className='container'>
     <h1>BMI Calculator</h1>
      <form>
        <div>
          <label htmlFor="weight">Weight(kg)
          </label>
          <input type="text"
          id="weight"
          value={weight}
          placeholder="Enter your weight..."
          onChange={(e)=>setWeight(e.target.value)}>
          </input>
          

          <label htmlFor="height">Height(cm)
          </label>
          <input type="text"
          id="height"
          value={height}
          placeholder="Enter your height..."
          onChange={(e)=>setHeight(e.target.value)}>
          </input>
        </div>
      </form>
      <div className="btnContainer">
      <button className="submit" onClick={calculateBMI}>SUBMIT</button>
      <button className="clear" onClick={clearStorage}>CLEAR</button>
      </div>
    {result &&(
      <div className="result">
          <h3>Your BMI is: {bmi}</h3>
          <p>You are {category}</p>
        </div>
    )
      }
    </div>
    </>
  )
}

export default App
