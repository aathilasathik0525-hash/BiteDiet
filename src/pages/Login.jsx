function Login() {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">

      <div className="bg-white p-8 rounded-2xl shadow-xl w-96">

        <h1 className="text-3xl font-bold text-center text-green-700">
          Login
        </h1>

        <input
          className="border w-full mt-6 p-3 rounded-lg"
          placeholder="Email"
        />

        <input
          type="password"
          className="border w-full mt-4 p-3 rounded-lg"
          placeholder="Password"
        />

        <button
          className="w-full mt-6 bg-green-600 text-white py-3 rounded-lg"
        >
          Login
        </button>

      </div>

    </div>
  );
}

export default Login;