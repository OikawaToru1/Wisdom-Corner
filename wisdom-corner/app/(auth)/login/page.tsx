"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // 1. Await fetch request
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      // 2. Handle HTTP errors using backend message if available
      if (!res.ok) {
        throw new Error(
          data.message || "Login failed. Please check your credentials.",
        );
      }

      console.log("Login successful:", data);

      // 3. Redirect and refresh page state
      router.push("/wisdom-quiz");
      router.refresh();
    } catch (err: any) {
      console.error("Error during login:", err);
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Login</h1>

      {/* Render error banner if present */}
      {error && (
        <div className="mb-4 p-3 text-sm text-red-700 bg-red-100 rounded border border-red-300 w-full max-w-sm text-center">
          {error}
        </div>
      )}

      <form
        onSubmit={handleLogin}
        className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4 w-full max-w-sm"
      >
        <div className="mb-4">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="username"
          >
            Username
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="username"
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div className="mb-6">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="password"
          >
            Password
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
            id="password"
            type="password"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div className="flex items-center justify-between">
          <button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50 cursor-pointer"
            type="submit"
            disabled={loading}
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </div>
      </form>
    </div>
  );
}

// "use client";

// import {useState, useEffect} from "react";
// import {useRouter} from "next/navigation";

// export default function Login() {

//     const router = useRouter();
//     const [username, setUsername] = useState("");
//     const [password, setPassword] = useState("");
//     const [error, setError] = useState("");
//     const [loading,setLoading] = useState(false);

//     const handleLogin = (e : React.FormEvent<HTMLFormElement>) => {
//         e.preventDefault();
//         setLoading(true);
//         setError("");
//         // Handle login logic here
//         console.log("Username:", username);
//         console.log("Password:", password);

//         try{
//             const res = fetch("/api/auth/login",{
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json"
//                 },
//                 body: JSON.stringify({ username, password })
//             })
//             .then((response) => {
//                 if (!response.ok) {
//                     throw new Error("Login failed");
//                 }
//                 return response.json();
//             })
//             .then((data) => {
//                 console.log("Login successful:", data);
//                 router.push("/wisdom-quiz"); // Redirect to the dashboard or desired page after successful login
//                 router.refresh(); // Refresh the page to update the state after login
//                 // Handle successful login (e.g., redirect, store token, etc.)
//             })
//             .catch((error) => {
//                 console.error("Error during login:", error);
//                 setError("Login failed. Please check your credentials.");
//             })
//             .finally(() => {
//                 setLoading(false);
//             });
//         }catch(error){
//             console.error("Error during login:", error);
//             setError("Login failed. Please check your credentials.");
//             setLoading(false);
//         }
//     };

//    useEffect(()=>{

//    },[])
//     return (
//         <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-gray-100">
//             <h1 className="text-3xl font-bold mb-6">Login</h1>
//             <form onSubmit={handleLogin}  className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4 w-full max-w-sm">
//                 <div className="mb-4">
//                     <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
//                         Username
//                     </label>
//                     <input
//                         className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//                         id="username"
//                         type="text"
//                         placeholder="Username"
//                         value={username}
//                         onChange={(e) => setUsername(e.target.value)}
//                     />
//                 </div>
//                 <div className="mb-6">
//                     <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
//                         Password
//                     </label>
//                     <input
//                         className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
//                         id="password"
//                         type="password"
//                         placeholder="********"
//                         value={password}
//                         onChange={(e) => setPassword(e.target.value)}
//                     />
//                 </div>
//                 <div className="flex items-center justify-between">
//                     <button
//                         className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
//                         type="submit"
//                         disabled={loading}
//                     >
//                         Sign In
//                     </button>
//                 </div>
//             </form>
//         </div>
//     );
// }
