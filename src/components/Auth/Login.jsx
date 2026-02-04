import React, { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const submitHandler = (e) => {
    e.preventDefault();
    console.log(email, password);
    setEmail("");
    setPassword("");
  };
  return (
    <div className="h-screen w-screen flex items-center justify-center">
      <div className="border-2 border-emerald-600 p-20 rounded-xl">
        <form
          className="flex flex-col items-center justify-center"
          onSubmit={(e) => {
            submitHandler(e);
          }}
        >
          <input
            required
            className="placeholder:text-gray-400 bg-transparent outline-none border-2 border-emerald-600 rounded-full py-3 px-5 text-xl"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
          <input
            required
            className="placeholder:text-gray-400 bg-transparent outline-none border-2 border-emerald-600 rounded-full py-3 px-5 text-xl mt-4"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
          />
          <button
            className="outline-none bg-emerald-600 rounded-full py-3 px-5 text-xl mt-4"
            type="password"
            placeholder="Enter your password"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
