import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddressPage() {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState("");
  const [landMark, setLandMark] = useState("");
  const [mobileNo, setMobileNo] = useState("");

  const [firstNameError, setFirstNameError] = useState(false);
  const [lastNameError, setLastNameError] = useState(false);
  const [addressError, setAddressError] = useState(false);
  const [pincodeError, setPincodeError] = useState(false);
  const [landMarkError, setLandMarkError] = useState(false);
  const [mobileNoError, setMobileNoError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    let valid = true;

    if (!firstName.trim()) {
      setFirstNameError(true);
      valid = false;
    }

    if (!lastName.trim()) {
      setLastNameError(true);
      valid = false;
    }

    if (!address.trim()) {
      setAddressError(true);
      valid = false;
    }

    if (!pincode.trim()) {
      setPincodeError(true);
      valid = false;
    }

    if (!landMark.trim()) {
      setLandMarkError(true);
      valid = false;
    }

    if (mobileNo.length !== 10) {
      setMobileNoError(true);
      valid = false;
    }

    if (valid) {
      const addressData = {
        firstName,
        lastName,
        address,
        pincode,
        landMark,
        mobileNo,
        isAddressIn: true,
      };

      localStorage.setItem("addressData", JSON.stringify(addressData));
      navigate("/addressconform");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Address Details</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              First Name
            </label>
            <input
              type="text"
              value={firstName}
              onChange={(e) => {
                setFirstName(e.target.value);
                setFirstNameError(false);
              }}
              className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                firstNameError ? "border-red-500" : "border-gray-300"
              }`}
            />
            {firstNameError && (
              <p className="text-red-500 text-sm mt-1">
                First name is required
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Last Name
            </label>
            <input
              type="text"
              value={lastName}
              onChange={(e) => {
                setLastName(e.target.value);
                setLastNameError(false);
              }}
              className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                lastNameError ? "border-red-500" : "border-gray-300"
              }`}
            />
            {lastNameError && (
              <p className="text-red-500 text-sm mt-1">Last name is required</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Mobile Number
            </label>
            <input
              type="text"
              value={mobileNo}
              onChange={(e) => {
                setMobileNo(e.target.value);
                setMobileNoError(false);
              }}
              className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                mobileNoError ? "border-red-500" : "border-gray-300"
              }`}
            />
            {mobileNoError && (
              <p className="text-red-500 text-sm mt-1">
                Mobile number must be exactly 10 digits
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Pin Code
            </label>
            <input
              type="text"
              value={pincode}
              onChange={(e) => {
                setPincode(e.target.value);
                setPincodeError(false);
              }}
              className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                pincodeError ? "border-red-500" : "border-gray-300"
              }`}
            />
            {pincodeError && (
              <p className="text-red-500 text-sm mt-1">Pin code is required</p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Address
            </label>
            <textarea
              rows={3}
              value={address}
              onChange={(e) => {
                setAddress(e.target.value);
                setAddressError(false);
              }}
              className={`w-full border rounded-lg px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                addressError ? "border-red-500" : "border-gray-300"
              }`}
            />
            {addressError && (
              <p className="text-red-500 text-sm mt-1">Address is required</p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Landmark
            </label>
            <input
              type="text"
              value={landMark}
              onChange={(e) => {
                setLandMark(e.target.value);
                setLandMarkError(false);
              }}
              className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                landMarkError ? "border-red-500" : "border-gray-300"
              }`}
            />
            {landMarkError && (
              <p className="text-red-500 text-sm mt-1">Landmark is required</p>
            )}
          </div>

          <div className="md:col-span-2">
            <button
              onClick={handleSubmit}
              className="w-full py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition duration-300"
            >
              Save Address
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddressPage;
