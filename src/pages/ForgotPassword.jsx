import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState();
  const [emailError, setEmailError] = useState(false);
  const [invalidMail, setInvalidMail] = useState(false);
  const storageValue = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const handlePassword = (e) => {
    e.preventDefault();
    if (!email) {
      setEmailError(true);
    }

    if (email === storageValue.email) {
      navigate("/ResetPassword");
    } else {
      setInvalidMail(true);
    }
  };
  return (
    <div className="flex items-center justify-center min-h-screen font-mono">
      <div className="w-96 shadow-xl p-8">
        <p className="text-3xl text-center mb-5">Forgot password</p>
        <div className="mb-5">
          <label className="block text-xl mb-2">email</label>
          <input
            className={`w-full border rounded p-2 ${emailError ? "border-red-500" : ""}`}
            type="text"
            placeholder="Enter Your Email"
            onChange={(e) => {
              setEmail(e.target.value);
              setEmailError(false);
            }}
          />
          {emailError && (
            <span className="text-red-500">email is required</span>
          )}

          {invalidMail && <span className="text-red-500">invalid email</span>}
        </div>
        <button
          onClick={handlePassword}
          className="w-full h-10 bg-black  text-white font-bold rounded hover:bg-black/80"
        >
          Forget Password
        </button>
      </div>
    </div>
  );
}

export default ForgotPassword;
