import { useState } from 'react'

function App() {
  const [weight, setWeight] = useState("")
  const [height, setHeight] = useState("")
  const [bmi, setBmi] = useState(null)
  const [message, setMessage] = useState("")
  const [color, setColor] = useState("")

  const calcBmi = (e) => {
    e.preventDefault();

    //  Validation
    if (!weight || !height || weight <= 0 || height <= 0) {
      alert("⚠️ Please enter valid weight and height values!");
      return;
    }

    //  Convert height from cm to meters
    let heightInMeters = height / 100;

    //  BMI calculation formula
    let bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);
    setBmi(bmiValue);

    //  BMI categories & messages
    if (bmiValue < 18.5) {
      setMessage("You are underweight 😔");
      setColor("text-yellow-500");
    } else if (bmiValue >= 18.5 && bmiValue < 25) {
      setMessage("You have a healthy weight ✅");
      setColor("text-green-500");
    } else if (bmiValue >= 25 && bmiValue < 30) {
      setMessage("You are overweight ⚠️");
      setColor("text-orange-500");
    } else {
      setMessage("You are obese ❗");
      setColor("text-red-500");
    }
  }

  const reload = () => {
    window.location.reload();
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-300">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-96">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-700">BMI Calculator</h2>
        <form onSubmit={calcBmi} className="space-y-5">
          
          {/* Weight Input */}
          <div>
            <label className="block text-gray-600 font-medium mb-1">Weight (kg)</label>
            <input 
              type="number" 
              placeholder="Enter weight" 
              value={weight} 
              onChange={(e) => setWeight(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          {/* Height Input */}
          <div>
            <label className="block text-gray-600 font-medium mb-1">Height (cm)</label>
            <input 
              type="number" 
              placeholder="Enter height" 
              value={height}  
              onChange={(e) => setHeight(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-between">
            <button 
              type="submit" 
              className="w-1/2 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors mr-2"
            >
              Calculate
            </button>
            <button 
              type="button" 
              onClick={reload}
              className="w-1/2 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400 transition-colors ml-2"
            >
              Reset
            </button>
          </div>

          {/* Output */}
          {bmi && (
            <div className="text-center mt-4">
              <h3 className={`text-lg font-semibold ${color}`}>
                Your BMI is: {bmi}
              </h3>
              <p className="mt-2 text-gray-700 font-medium">{message}</p>
            </div>
          )}
        </form>
      </div>
    </div>
  )
}

export default App
