import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


function Dashboard() {

  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalReviews: 0,
    uploadedFiles: 0,
    averageScore: "0%"
  });


  const userName = localStorage.getItem("name");


  useEffect(() => {

    fetch("http://https://ai-code-review-assistant-4e1y.onrender.com/stats")
      .then((res)=>res.json())
      .then((data)=>setStats(data))
      .catch((error)=>console.log(error));

  }, []);




  const logout = () => {

    localStorage.clear();

    alert("Logout successful");

    navigate("/");

  };




  return (

    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 flex">


      {/* Sidebar */}

      <div className="w-64 bg-gradient-to-b from-blue-900 to-purple-900 text-white p-6 shadow-xl">


        <h2 className="text-2xl font-bold mb-10">
          🤖 AI Review
        </h2>


        <div className="space-y-5">


          <p className="text-yellow-300 font-bold">
            🏠 Dashboard
          </p>


          <p
            className="cursor-pointer hover:text-yellow-300"
            onClick={()=>navigate("/paste-code")}
          >
            📝 Paste Code
          </p>


          <p
            className="cursor-pointer hover:text-yellow-300"
            onClick={()=>navigate("/upload-file")}
          >
            📂 Upload File
          </p>


          <p
            className="cursor-pointer hover:text-yellow-300"
            onClick={()=>navigate("/history")}
          >
            📜 History
          </p>


          <p
            className="cursor-pointer hover:text-yellow-300"
            onClick={()=>navigate("/profile")}
          >
            👤 Profile
          </p>


          <p
            className="cursor-pointer hover:text-yellow-300"
            onClick={logout}
          >
            🚪 Logout
          </p>


        </div>


      </div>





      {/* Main */}

      <div className="flex-1 p-8">


        <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">

          <h1 className="text-4xl font-bold text-blue-900">
            Welcome, {userName} 👋
          </h1>

          <p className="text-gray-500 mt-2">
            Analyze your code and get smart improvement suggestions.
          </p>

        </div>





        {/* Cards */}

        <div className="grid grid-cols-3 gap-6">


          <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-blue-600">

            <h2 className="text-4xl font-bold text-blue-600">
              {stats.totalReviews}
            </h2>

            <p className="mt-2">
              📄 Total Reviews
            </p>

          </div>




          <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-green-600">

            <h2 className="text-4xl font-bold text-green-600">
              {stats.uploadedFiles}
            </h2>

            <p className="mt-2">
              📂 Uploaded Files
            </p>

          </div>




          <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-purple-600">

            <h2 className="text-4xl font-bold text-purple-600">
              {stats.averageScore}
            </h2>

            <p className="mt-2">
              ⭐ Average Score
            </p>

          </div>


        </div>





        {/* Buttons */}

        <div className="mt-8 flex gap-5">


          <button
            onClick={()=>navigate("/paste-code")}
            className="bg-blue-700 text-white px-7 py-3 rounded-xl hover:bg-blue-800 shadow"
          >
            📝 Review Code
          </button>



          <button
            onClick={()=>navigate("/upload-file")}
            className="bg-green-700 text-white px-7 py-3 rounded-xl hover:bg-green-800 shadow"
          >
            📂 Upload File
          </button>



          <button
            onClick={()=>navigate("/history")}
            className="bg-purple-700 text-white px-7 py-3 rounded-xl hover:bg-purple-800 shadow"
          >
            📜 View History
          </button>


        </div>





        {/* Info */}

        <div className="mt-10 bg-white p-6 rounded-2xl shadow-lg">

          <h2 className="text-xl font-bold text-blue-900">
            🚀 AI Code Review Assistant
          </h2>

          <p className="text-gray-600 mt-2">
            Upload files or paste your code to find issues,
            warnings and improvement suggestions.
          </p>

        </div>



      </div>


    </div>

  );

}


export default Dashboard;