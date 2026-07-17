import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function UploadFile() {

  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [review, setReview] = useState(null);


  const handleUpload = async () => {

    if (!file) {

      alert("Please choose a file first!");

      return;

    }


    const formData = new FormData();

    formData.append("file", file);



    try {

      const response = await axios.post(

        "http://https://ai-code-review-assistant-4e1y.onrender.com/upload",

        formData

      );


      setReview(response.data.review);

      alert("File uploaded successfully!");


    } catch(error) {

      console.log(error);

      alert("Upload Failed!");

    }

  };





  return (

    <div className="min-h-screen bg-gray-100 flex">



      {/* Sidebar */}

      <div className="w-64 bg-blue-900 text-white p-5">


        <h2 className="text-2xl font-bold mb-6">
          AI Review
        </h2>



        <div className="space-y-4">


          <button
            onClick={() => navigate("/dashboard")}
            className="block hover:text-yellow-300"
          >
            🏠 Dashboard
          </button>


          <button
            onClick={() => navigate("/paste-code")}
            className="block hover:text-yellow-300"
          >
            📝 Paste Code
          </button>


          <button className="block text-yellow-300 font-bold">
            📂 Upload File
          </button>


          <button
            onClick={() => navigate("/history")}
            className="block hover:text-yellow-300"
          >
            📜 Review History
          </button>


        </div>


      </div>







      {/* Main Content */}

      <div className="flex-1 p-8">


        <h1 className="text-3xl font-bold mb-6">
          Upload Source Code File
        </h1>




        <div className="bg-white p-6 rounded-xl shadow-lg">


          <input

            type="file"

            accept=".js,.py,.java,.cpp,.c,.txt"

            onChange={(e)=>setFile(e.target.files[0])}

            className="
            block w-full text-sm text-gray-500
            file:mr-4 file:py-2 file:px-4
            file:rounded-lg file:border-0
            file:bg-blue-600 file:text-white
            hover:file:bg-blue-700
            "

          />





          <button

            onClick={handleUpload}

            className="mt-5 bg-green-600 text-white px-6 py-2 rounded-lg"

          >

            Upload File

          </button>





          {file && (

            <p className="mt-4">

              Selected File:
              <b className="ml-2">
                {file.name}
              </b>

            </p>

          )}


        </div>








        {review && (

          <div className="mt-8 bg-white p-6 rounded-xl shadow-lg">


            <h2 className="text-2xl font-bold mb-5">
              🤖 AI Review Result
            </h2>





            <div className="mb-6">


              <h3 className="font-bold text-red-600">
                🔍 Static Analysis
              </h3>



              <pre className="bg-gray-100 p-4 rounded mt-2 whitespace-pre-wrap">

                {JSON.stringify(review.staticAnalysis,null,2)}

              </pre>


            </div>






            <div>


              <h3 className="font-bold text-green-600">
                💡 AI Suggestions
              </h3>



              <pre className="bg-gray-100 p-4 rounded mt-2 whitespace-pre-wrap">

                {review.aiSuggestion}

              </pre>


            </div>




          </div>

        )}



      </div>


    </div>

  );

}


export default UploadFile;
