import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


function ReviewHistory() {

  const navigate = useNavigate();

  const [history, setHistory] = useState([]);


  useEffect(() => {

    fetch("http://https://ai-code-review-assistant-4e1y.onrender.com/history")
      .then((res) => res.json())
      .then((data) => {

        setHistory(data);

      })
      .catch((error) => {

        console.log(error);

      });


  }, []);



  return (

    <div className="min-h-screen bg-gray-100 flex">


      <div className="w-64 bg-blue-900 text-white p-5">


        <h2 className="text-2xl font-bold mb-6">
          AI Review
        </h2>


        <button
          onClick={() => navigate("/dashboard")}
          className="block mb-4 hover:text-yellow-300"
        >
          🏠 Dashboard
        </button>


        <button
          onClick={() => navigate("/paste-code")}
          className="block mb-4 hover:text-yellow-300"
        >
          📝 Paste Code
        </button>


        <button
          onClick={() => navigate("/upload-file")}
          className="block mb-4 hover:text-yellow-300"
        >
          📂 Upload File
        </button>


        <button className="text-yellow-300 font-bold">
          📜 Review History
        </button>


      </div>




      <div className="flex-1 p-8">


        <h1 className="text-3xl font-bold mb-6">
          Review History
        </h1>




        {
          history.length === 0 ? (

            <p>
              No reviews found
            </p>

          ) : (


            history.map((item, index) => (


              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg mb-5"
              >


                <h2 className="text-xl font-bold">
                  Review {index + 1}
                </h2>


                <p className="text-gray-500 mt-2">
                  Date: {new Date(item.date).toLocaleString()}
                </p>



                <h3 className="mt-4 font-bold text-red-600">
                  ❌ Issues
                </h3>

                {
                  item.review?.staticAnalysis?.issues?.length > 0 ?

                  item.review.staticAnalysis.issues.map((data, i) => (
                    <p key={i}>
                      • {data}
                    </p>
                  ))

                  :

                  <p>No issues found</p>

                }





                <h3 className="mt-4 font-bold text-yellow-600">
                  ⚠️ Warnings
                </h3>

                {
                  item.review?.staticAnalysis?.warnings?.length > 0 ?

                  item.review.staticAnalysis.warnings.map((data, i) => (
                    <p key={i}>
                      • {data}
                    </p>
                  ))

                  :

                  <p>No warnings</p>

                }





                <h3 className="mt-4 font-bold text-green-600">
                  💡 Suggestions
                </h3>


                {
                  item.review?.staticAnalysis?.suggestions?.length > 0 ?

                  item.review.staticAnalysis.suggestions.map((data, i) => (
                    <p key={i}>
                      • {data}
                    </p>
                  ))

                  :

                  <p>No suggestions</p>

                }




                <h3 className="mt-4 font-bold text-blue-600">
                  🤖 AI Review
                </h3>


                <pre className="bg-gray-100 p-4 rounded-lg mt-2 whitespace-pre-wrap">
                  {item.review?.aiSuggestion}
                </pre>



              </div>


            ))

          )
        }



      </div>


    </div>

  );

}


export default ReviewHistory;