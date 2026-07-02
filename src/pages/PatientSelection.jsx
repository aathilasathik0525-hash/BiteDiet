import { useNavigate } from "react-router-dom";

function PatientSelection() {
  const navigate = useNavigate();

  const selectUser = (type) => {
    localStorage.setItem("patientType", type);
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-green-100 to-emerald-200 flex justify-center items-center p-6">

      <div className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-md">

        <h1 className="text-4xl font-bold text-center text-green-700">
          BiteDiet
        </h1>

        <p className="text-center text-gray-600 mt-3">
          Smart Health-Aware Cooking
        </p>

        <h2 className="text-center text-2xl font-semibold mt-8 mb-6">
          Who are you?
        </h2>

        <button
          onClick={() => selectUser("diabetic")}
          className="w-full mb-4 bg-green-600 text-white py-4 rounded-xl hover:bg-green-700 transition"
        >
          🩸 Diabetic Patient
        </button>

        <button
          onClick={() => selectUser("bp")}
          className="w-full mb-4 bg-blue-600 text-white py-4 rounded-xl hover:bg-blue-700 transition"
        >
          ❤️ BP Patient
        </button>

        <button
          onClick={() => selectUser("normal")}
          className="w-full bg-orange-500 text-white py-4 rounded-xl hover:bg-orange-600 transition"
        >
          🥗 Normal User
        </button>

      </div>

    </div>
  );
}

export default PatientSelection;