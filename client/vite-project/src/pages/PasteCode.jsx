import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Editor from "@monaco-editor/react";


function PasteCode() {

  const navigate = useNavigate();

  const [code, setCode] = useState("");
  const [review, setReview] = useState(null);



  const handleReview = async () => {

    if(code.trim() === ""){
      alert("Please paste your code first!");
      return;
    }


    try{

      const response = await axios.post(
        "http://https://ai-code-review-assistant-4e1y.onrender.com/review",
        {
          code
        }
      );


      setReview(response.data.review);

      alert("Code reviewed successfully!");

    }

    catch(error){

      console.log(error);
      alert("Review Failed!");

    }

  };




  const clearCode = () => {

    setCode("");
    setReview(null);

  };





  return (

    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 flex">


      {/* Sidebar */}

      <div className="w-64 bg-gradient-to-b from-blue-900 to-purple-900 text-white p-6 shadow-xl">


        <h2 className="text-2xl font-bold mb-10">
          🤖 AI Review
        </h2>


        <div className="space-y-5">


          <button
            onClick={()=>navigate("/dashboard")}
            className="block hover:text-yellow-300"
          >
            🏠 Dashboard
          </button>


          <button
            className="block text-yellow-300 font-bold"
          >
            📝 Paste Code
          </button>


          <button
            onClick={()=>navigate("/upload-file")}
            className="block hover:text-yellow-300"
          >
            📂 Upload File
          </button>


          <button
            onClick={()=>navigate("/history")}
            className="block hover:text-yellow-300"
          >
            📜 History
          </button>


        </div>


      </div>





      {/* Main */}

      <div className="flex-1 p-8">


        <div className="bg-white p-6 rounded-2xl shadow-lg mb-6">

          <h1 className="text-3xl font-bold text-blue-900">
            📝 Paste Your Code
          </h1>

          <p className="text-gray-500 mt-2">
            Paste JavaScript code and get instant review suggestions.
          </p>

        </div>





        <div className="rounded-xl overflow-hidden shadow-xl">

          <Editor

            height="400px"

            language="javascript"

            theme="vs-dark"

            value={code}

            onChange={(value)=>setCode(value || "")}

          />

        </div>





        <div className="flex gap-4 mt-5">


          <button

            onClick={handleReview}

            className="bg-blue-700 hover:bg-blue-800 text-white px-7 py-3 rounded-xl shadow"

          >

            🚀 Review Code

          </button>




          <button

            onClick={clearCode}

            className="bg-red-600 hover:bg-red-700 text-white px-7 py-3 rounded-xl shadow"

          >

            🗑 Clear

          </button>


        </div>





        {review && (

          <div className="mt-8 bg-white p-6 rounded-2xl shadow-lg">


            <h2 className="text-2xl font-bold text-blue-900 mb-5">
              🤖 AI Review Result
            </h2>




            <h3 className="font-bold text-red-600">
              🔍 Static Analysis
            </h3>


            <pre className="bg-gray-100 p-4 rounded-lg mt-3 whitespace-pre-wrap">
              {JSON.stringify(review.staticAnalysis,null,2)}
            </pre>




            <h3 className="font-bold text-green-600 mt-6">
              💡 AI Suggestions
            </h3>


            <pre className="bg-gray-100 p-4 rounded-lg mt-3 whitespace-pre-wrap">
              {review.aiSuggestion}
            </pre>



          </div>

        )}



      </div>


    </div>

  );

}


export default PasteCode;