import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AddressConform() {
  const navigate = useNavigate();

  const [firstNameShow, setFirstNameShow] = useState("");
  const [lastNameShow, setLastNameShow] = useState("");
  const [addressShow, setAddressShow] = useState("");
  const [emailShow, setEmailShow] = useState("");
  const [landMarkShow, setLandMarkShow] = useState("");
  const [mobileNoShow, setMobileNoShow] = useState("");

  useEffect(() => {
    const addressDataShow = JSON.parse(
      localStorage.getItem("addressData") || "{}",
    );

    setFirstNameShow(addressDataShow.firstName || "");
    setLastNameShow(addressDataShow.lastName || "");
    setAddressShow(addressDataShow.address || "");
    setLandMarkShow(addressDataShow.landMark || "");
    setMobileNoShow(addressDataShow.mobileNo || "");
  }, []);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    setEmailShow(user.email || "");
  }, []);

  const handleEdit = () => {
    navigate("/AddressPage");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Address Details</h2>

          <button
            onClick={handleEdit}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            Edit
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              First Name
            </label>
            <input
              type="text"
              value={firstNameShow}
              readOnly
              className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50 cursor-auto focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Last Name
            </label>
            <input
              type="text"
              value={lastNameShow}
              readOnly
              className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50 cursor-auto focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Mobile Number
            </label>
            <input
              type="text"
              value={mobileNoShow}
              readOnly
              className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50 cursor-auto focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Email
            </label>
            <input
              type="text"
              value={emailShow}
              readOnly
              className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50 cursor-auto focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Address
            </label>
            <textarea
              value={addressShow}
              readOnly
              rows={3}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50 resize-none cursor-auto focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Landmark
            </label>
            <input
              type="text"
              value={landMarkShow}
              readOnly
              className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50 cursor-auto focus:outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddressConform;
