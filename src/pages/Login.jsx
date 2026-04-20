import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [loginError, setLoginError] = useState(false);
  const storageValue = JSON.parse(localStorage.getItem("user"));

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      setEmailError(true);
    }

    if (!password) {
      setPasswordError(true);
    }

    if (email === storageValue.email && password === storageValue.password) {
      storageValue.isLoginedIn = true;

      localStorage.setItem("user", JSON.stringify(storageValue));
      navigate("/");
    }else{
      setLoginError(true);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen font-mono">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96">
        <div className="mb-5">
          <h1 className="text-3xl font-bold text-blue-500 text-center">
            Senpai Shop
          </h1>
          <p className="text-center text-gray-500 mt-2">
            Login to your account
          </p>
        </div>

        <form className="flex flex-col gap-4">
          <div>
            <label className="block mb-1 font-bold">Email</label>
            <input
              type="email"
              placeholder="Enter Your Email"
              className={`w-full border p-2 rounded ${emailError ? "border-red-400" : ""}`}
              onChange={(e) => {
                setEmail(e.target.value);
                setEmailError(false);
              }}
            />
            {emailError && (
              <span className="text-red-500">email is required</span>
            )}
          </div>

          <div>
            <label className="block mb-1 font-bold">Password</label>
            <input
              type="password"
              placeholder="Enter Your Password"
              className={`w-full border p-2 rounded ${passwordError ? "border-red-500" : ""}`}
              onChange={(e) => {
                setPassword(e.target.value);
                setPasswordError(false);
              }}
            />
            {passwordError && (
              <span className="text-red-500">password is required</span>
            )}
            {loginError && (
              <span className="text-red-500">invalid email or password</span>
            )}
          </div>

          <button
            type="submit"
            onClick={handleSubmit}
            className="bg-black font-bold text-white p-2 rounded w-full hover:bg-black/80"
          >
            Login
          </button>
        </form>

        <div className="flex justify-between mt-4 text-sm">
          <Link to="/ForgotPassword" className="hover:text-blue-600">
            Forgot Password?
          </Link>

          <Link to="/AccountLogin" className="hover:text-blue-600">
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
