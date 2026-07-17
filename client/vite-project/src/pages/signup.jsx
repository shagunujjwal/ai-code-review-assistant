import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";


function Signup() {

  const navigate = useNavigate();

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");



  const handleSignup = async()=>{

    try{

      const response = await axios.post(
        "http://https://ai-code-review-assistant-4e1y.onrender.com/signup",
        {
          name,
          email,
          password
        }
      );


      if(response.data.success){

        alert("Signup successful");

        navigate("/");

      }

      else{

        alert(response.data.message);

      }

    }

    catch(error){

      console.log(error);

      alert("Signup failed");

    }

  };





  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-700 via-blue-700 to-blue-900">


      <div className="bg-white w-96 p-8 rounded-2xl shadow-2xl">


        <div className="text-center mb-6">

          <div className="text-5xl mb-3">
            🚀
          </div>

          <h1 className="text-3xl font-bold text-blue-900">
            Create Account
          </h1>

          <p className="text-gray-500 mt-2">
            Join AI Code Review Platform
          </p>

        </div>




        <input

          placeholder="Enter Name"

          className="w-full border p-3 mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"

          onChange={(e)=>setName(e.target.value)}

        />




        <input

          type="email"

          placeholder="Enter Email"

          className="w-full border p-3 mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"

          onChange={(e)=>setEmail(e.target.value)}

        />





        <input

          type="password"

          placeholder="Create Password"

          className="w-full border p-3 mb-5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"

          onChange={(e)=>setPassword(e.target.value)}

        />





        <button

          onClick={handleSignup}

          className="w-full bg-blue-700 hover:bg-blue-800 text-white p-3 rounded-lg font-bold transition"

        >

          🚀 Signup

        </button>




        <p className="mt-5 text-center text-gray-600">

          Already have an account?

          <button

            onClick={() => navigate("/")}

            className="text-blue-700 ml-2 font-bold hover:underline"

          >

            Login

          </button>

        </p>



      </div>


    </div>

  );

}


export default Signup;