import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ResetPassword() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [passwordError, setPasswordError] = useState(false);
  const [confirmPasswordError, setConfirmPasswordError] = useState(false);
  const [matchError, setMatchError] = useState(false);
  const storageValue = JSON.parse(localStorage.getItem("user"));

  const handleResetPassword = (e) => {
    e.preventDefault();

    let valid = true;

    if (!password) {
      setPasswordError(true);
      valid = false;
    }

    if (!confirmPassword) {
      setConfirmPasswordError(true);
      valid = false;
    }

    if (confirmPassword !== password && password && confirmPassword) {
      setMatchError(true);
      valid = false;
    }

    if (valid) {
      storageValue.password = password;

      localStorage.setItem("user", JSON.stringify(storageValue));
      navigate("/Login");
    }
  };
  return (
    <div className="flex justify-center items-center min-h-screen font-mono">
      <div className="w-96 shadow-xl p-8">
        <h1 className="text-3xl text-center mb-5">Reset Password</h1>
        <div className="mb-2">
          <label className="block text-xl mb-1">Password</label>
          <input
            className={`border rounded w-full p-2 ${passwordError ? "border-red-500" : ""}`}
            placeholder="Enter Your Password"
            type="password"
            onChange={(e) => {
              setPassword(e.target.value);
              setPasswordError(false);
              setMatchError(false);
            }}
          />
          {passwordError && (
            <span className="text-red-500">password is required</span>
          )}
        </div>
        <div className="mb-5">
          <label className="block text-xl mb-1">Confirm Password</label>
          <input
            className={`border rounded w-full p-2 ${confirmPasswordError ? "border-red-500" : ""}`}
            type="password"
            placeholder="Confirm Your Password"
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              setConfirmPasswordError(false);
              setMatchError(false);
            }}
          />
          {confirmPasswordError && (
            <span className="text-red-500">confirm password is required</span>
          )}

          {matchError && (
            <span className="text-red-500">password does not match</span>
          )}
        </div>
        <button
          onClick={handleResetPassword}
          className="w-full bg-black text-white h-10 hover:bg-black/80"
        >
          Reset Password
        </button>
      </div>
    </div>
  );
}

export default ResetPassword;
