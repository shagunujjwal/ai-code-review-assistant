import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";


function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");



  const handleLogin = async () => {

    try {

      const response = await axios.post(
        "http://https://ai-code-review-assistant-4e1y.onrender.com/login",
        {
          email,
          password
        }
      );


      if(response.data.success){

        localStorage.setItem("token", response.data.token);
        localStorage.setItem("name", response.data.name);
        localStorage.setItem("email", response.data.email);

        alert("Login successful");

        navigate("/dashboard");

      }
      else{

        alert(response.data.message);

      }

    }

    catch(error){

      console.log(error);
      alert("Login failed");

    }

  };




  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-700 to-purple-700">


      <div className="bg-white w-96 p-8 rounded-2xl shadow-2xl">


        <div className="text-center mb-6">

          <div className="text-5xl mb-3">
            🤖
          </div>

          <h1 className="text-3xl font-bold text-blue-900">
            AI Code Review
          </h1>

          <p className="text-gray-500 mt-2">
            Analyze your code with smart suggestions
          </p>

        </div>




        <input

          type="email"

          placeholder="Enter Email"

          className="w-full border p-3 mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"

          value={email}

          onChange={(e)=>setEmail(e.target.value)}

        />





        <input

          type="password"

          placeholder="Enter Password"

          className="w-full border p-3 mb-5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"

          value={password}

          onChange={(e)=>setPassword(e.target.value)}

        />





        <button

          onClick={handleLogin}

          className="w-full bg-blue-700 hover:bg-blue-800 text-white p-3 rounded-lg font-bold transition"

        >

          🔐 Login

        </button>





        <p className="mt-5 text-center text-gray-600">

          Don't have an account?

          <button

            onClick={() => navigate("/signup")}

            className="text-blue-700 ml-2 font-bold hover:underline"

          >

            Signup

          </button>

        </p>


      </div>


    </div>

  );

}


export default Login;