import { useNavigate } from "react-router-dom";

function Profile() {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.removeItem("token");

    alert("Logout successful");

    navigate("/");

  };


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
          onClick={() => navigate("/upload-file")}
          className="block mb-4 hover:text-yellow-300"
        >
          📂 Upload File
        </button>


        <button
          onClick={() => navigate("/history")}
          className="block mb-4 hover:text-yellow-300"
        >
          📜 Review History
        </button>


        <button
          className="text-yellow-300"
        >
          👤 Profile
        </button>


      </div>





      <div className="flex-1 p-8">


        <h1 className="text-3xl font-bold mb-6">
          User Profile
        </h1>


        <div className="bg-white p-6 rounded-xl shadow-lg">


          <h2 className="text-xl font-bold">
            AI Code Review User
          </h2>


          <p className="mt-3">
            Account Status: Active ✅
          </p>


          <button

            onClick={logout}

            className="mt-5 bg-red-600 text-white px-6 py-2 rounded"

          >

            🚪 Logout

          </button>


        </div>


      </div>


    </div>

  );

}


export default Profile;