import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AccountLogin() {
  const navigate = useNavigate("");
  const [firstName, setFirstName] = useState("");
  const [age, setAge] = useState("");
  const [password, setPassword] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [firstNameError, setFirstNameError] = useState(false);
  const [ageError, setAgeError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [lastNameError, setLastNameError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [confirmPasswordError, setConfirmPasswordError] = useState(false);
  const [matchError, setMatchError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    let valid = true;

    if (!firstName) {
      setFirstNameError(true);
      valid = false;
    }

    if (!age) {
      setAgeError(true);
      valid = false;
    }

    if (!password) {
      setPasswordError(true);
      valid = false;
    }

    if (!lastName) {
      setLastNameError(true);
      valid = false;
    }

    if (!email) {
      setEmailError(true);
      valid = false;
    }

    if (!confirmPassword) {
      setConfirmPasswordError(true);
      valid = false;
    }

    if (password !== confirmPassword) {
      setMatchError(true);
      valid = false;
    }

    if (valid) {
      const user = {
        firstName,
        lastName,
        age,
        email,
        password,
        isLoginedIn : true
      };

      localStorage.setItem("user", JSON.stringify(user));
      navigate("/");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen font-mono bg-gray-100">
      <div className="bg-white p-8 shadow-lg w-136">
        <div className="mb-3">
          <h1 className="text-3xl font-bold text-blue-500 text-center mb-5">
            Senpai Shop
          </h1>
          <p className="text-gray-500 text-center">Create Your Account</p>
        </div>

        <form className="grid grid-cols-2 gap-4 mb-5">
          <div>
            <div>
              <label className="block mb-2 font-semibold">First Name</label>
              <input
                className={`w-full border mb-1 p-2 rounded ${firstNameError ? "border-red-500" : ""}`}
                type="text"
                onChange={(e) => {
                  setFirstName(e.target.value);
                  setFirstNameError(false);
                }}
              />
              {firstNameError && (
                <span className="text-red-500">first name is required</span>
              )}
            </div>
            <div>
              <label className="block mb-2 font-semibold">Age</label>
              <input
                className={`w-full border mb-1 p-2 rounded ${ageError ? "border-red-500" : ""}`}
                type="number"
                onChange={(e) => {
                  setAge(e.target.value);
                  setAgeError(false);
                }}
              />
              {ageError && (
                <span className="text-red-500">age is required</span>
              )}
            </div>
            <div>
              <label className="block mb-2 font-semibold">Password</label>
              <input
                className={`w-full border mb-1 p-2 rounded ${passwordError ? "border-red-500" : ""}`}
                type="password"
                onChange={(e) => {
                  setPassword(e.target.value);
                  setPasswordError(false);
                }}
              />
              {passwordError && (
                <span className="text-red-500">password is required</span>
              )}
            </div>
          </div>

          <div>
            <div>
              <label className="block mb-2 font-semibold">Last Name</label>
              <input
                className={`w-full border mb-1 p-2 rounded ${lastNameError ? "border-red-500" : ""}`}
                type="text"
                onChange={(e) => {
                  setLastName(e.target.value);
                  setLastNameError(false);
                }}
              />
              {lastNameError && (
                <span className="text-red-500">last name is required</span>
              )}
            </div>
            <div>
              <label className="block mb-2 font-semibold">Email</label>
              <input
                className={`w-full border mb-1 p-2 rounded ${emailError ? "border-red-500" : ""}`}
                type="email"
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError(false);
                }}
              />
              {emailError && (
                <span className="text-red-500">mail is required</span>
              )}
            </div>
            <div>
              <label className="block mb-2 font-semibold">
                Confirm Password
              </label>
              <input
                className={`w-full border mb-1 p-2 rounded ${confirmPasswordError ? "border-red-500" : ""}`}
                type="password"
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setConfirmPasswordError(false);
                }}
              />
              {confirmPasswordError && (
                <span className="text-red-500">confirm password is required</span>
              )}
              {matchError && (
                <span className="text-red-500">password does not match</span>
              )}
            </div>
          </div>
        </form>

        <button
          onClick={handleSubmit}
          className="w-full bg-black text-white h-10 rounded hover:bg-black/80"
        >
          Submit
        </button>
      </div>
    </div>
  );
}

export default AccountLogin;
