
import React, { useContext, useEffect, useState } from "react";
import {
  ArrowLeft,
  Camera,
  FileImage,
  PlusIcon,
  Trash2,
  UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { assets } from "../../assets/assets_admin/assets";
import { AdminContext } from "../../context/AdminContext";
import { AppContext } from "../../context/AppContext";

const AddParent = () => {
  const { adminToken } = useContext(AdminContext);
  const { backendUrl } = useContext(AppContext);

  const [formData, setFormData] = useState({
    fullName: "",
//     lastName: "",
    phone: "",
    email: "",
    password: "",
    gender: "",
    birthDate: "",
    relationshipType: "",
    homeDistrict: "",
    homeVillage: "",
    TA: "",
  });

  const [children, setChildren] = useState([""]);

  // Actual image files
  const [profileImage, setProfileImage] = useState(null);
  const [idImage, setIdImage] = useState(null);

  // Preview URLs
  const [profilePreview, setProfilePreview] = useState("");
  const [idPreview, setIdPreview] = useState("");

  const [loading, setLoading] = useState(false);

  // Release preview URLs when they change or component unmounts
  useEffect(() => {
    return () => {
      if (profilePreview) URL.revokeObjectURL(profilePreview);
      if (idPreview) URL.revokeObjectURL(idPreview);
    };
  }, [profilePreview, idPreview]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e, field) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must not exceed 5MB.");
      e.target.value = "";
      return;
    }

    const previewURL = URL.createObjectURL(file);

    if (field === "profileimage") {
      setProfileImage(file);
      setProfilePreview(previewURL);
    } else if (field === "idimage") {
      setIdImage(file);
      setIdPreview(previewURL);
    }
  };

  // Add another child input
  const addChild = () => {
    setChildren((prev) => [...prev, ""]);
  };

  // Update a child's name
  const handleChildChange = (index, value) => {
    setChildren((prev) =>
      prev.map((child, i) => (i === index ? value : child))
    );
  };

  // Remove a child input
  const removeChild = (index) => {
    setChildren((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validChildren = children
      .map((child) => child.trim())
      .filter(Boolean);

    if (!profileImage || !idImage) {
      toast.error("Please upload both the profile picture and national ID.");
      return;
    }

    if (validChildren.length === 0) {
      toast.error("Please provide at least one child's name.");
      return;
    }

    if (!adminToken) {
      toast.error("Admin authentication token is missing. Please log in again.");
      return;
    }

    const payload = new FormData();

    payload.append(
      "name",
      formData.fullName.trim()
    );

    payload.append("email", formData.email.trim());
    payload.append("password", formData.password);
    payload.append("phone", formData.phone.trim());
    payload.append("gender", formData.gender);
    payload.append("dob", formData.birthDate);
    payload.append("relationshipType", formData.relationshipType);
    payload.append("district", formData.homeDistrict.trim());
    payload.append("traditionalAuthority", formData.TA.trim());
    payload.append("village", formData.homeVillage.trim());

    payload.append("children", JSON.stringify(validChildren));

    // Send actual File objects, not preview URLs
    payload.append("profileimage", profileImage);
    payload.append("idimage", idImage);

    try {
      setLoading(true);

      const {
            data
      } = await axios.post(backendUrl+`/api/admin/add-parent`,
            payload,
            {
                  headers: {
                        adminToken
                  }
            }
      )

      console.log(data)

      if (data.success) {
        toast.success(data.message || "Parent registered successfully.");

        setFormData({
          fullName: "",
      //     lastName: "",
          phone: "",
          email: "",
          password: "",
          gender: "",
          birthDate: "",
          relationshipType: "",
          homeDistrict: "",
          homeVillage: "",
          TA: "",
        });

        setChildren([""]);
        setProfileImage(null);
        setIdImage(null);
        setProfilePreview("");
        setIdPreview("");

        document.querySelectorAll('input[type="file"]').forEach((input) => {
          input.value = "";
        });
      } else {
        toast.error(data.message || "Unable to register parent.");
      }
    } catch (error) {
      console.error("Add parent error:", error);

      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong while registering the parent."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full border border-black/10 rounded p-2.5 outline-none focus:border-blue-900 text-sm";

  const labelClass = "text-sm font-medium text-gray-600";

  return (
    <div className="flex w-full min-h-[90vh]">
      <div className="w-full lg:w-[85%] h-fit p-6 rounded m-auto">
        <h1 className="text-center font-bold text-lg text-blue-950 mb-6">
          New Parent
        </h1>

        <Link
          to="/parents"
          className="flex items-center gap-1 text-yellow-700 font-semibold mb-6"
        >
          <ArrowLeft className="size-4" />
          Back
        </Link>

        <form
          onSubmit={handleSubmit}
          className="shadow border border-black/10 rounded p-6"
        >
          {/* Image uploads */}
          <div className="mb-8">
            <h2 className="font-semibold text-blue-950 mb-4">
              Parent Identification
            </h2>

            <div className="grid sm:grid-cols-2 gap-6">
              {/* Profile picture */}
              <div className="border border-dashed border-gray-300 rounded-lg p-5 flex flex-col items-center justify-center text-center">
                <div className="w-28 h-28 rounded-full bg-gray-100 border overflow-hidden flex items-center justify-center mb-3">
                  {profilePreview ? (
                    <img
                      src={profilePreview}
                      alt="Parent profile preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <UserRound className="size-12 text-gray-400" />
                  )}
                </div>

                <p className="font-semibold text-sm text-gray-700">
                  Profile Picture
                </p>

                <p className="text-xs text-gray-400 mt-1 mb-3">
                  Upload a clear passport-style photograph.
                </p>

                <label className="cursor-pointer bg-blue-900 hover:bg-blue-950 text-white text-xs font-semibold px-4 py-2 rounded">
                  <Camera className="inline size-4 mr-1" />
                  Choose Image
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) =>
                      handleFileChange(e, "profileimage")
                    }
                  />
                </label>

                {profileImage && (
                  <p className="text-xs text-green-700 mt-2">
                    {profileImage.name}
                  </p>
                )}
              </div>

              {/* National ID */}
              <div className="border border-dashed border-gray-300 rounded-lg p-5 flex flex-col items-center justify-center text-center">
                <div className="w-full h-28 rounded bg-gray-100 border overflow-hidden flex items-center justify-center mb-3">
                  {idPreview ? (
                    <img
                      src={idPreview}
                      alt="National ID preview"
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <FileImage className="size-12 text-gray-400" />
                  )}
                </div>

                <p className="font-semibold text-sm text-gray-700">
                  National ID
                </p>

                <p className="text-xs text-gray-400 mt-1 mb-3">
                  Upload a clear image or scan of the ID.
                </p>

                <label className="cursor-pointer bg-blue-900 hover:bg-blue-950 text-white text-xs font-semibold px-4 py-2 rounded">
                  <FileImage className="inline size-4 mr-1" />
                  Choose ID Image
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => handleFileChange(e, "idimage")}
                  />
                </label>

                {idImage && (
                  <p className="text-xs text-green-700 mt-2">
                    {idImage.name}
                  </p>
                )}
              </div>
            </div>
          </div>

          <hr className="border-black/10 mb-8" />

          {/* Personal information */}
          <h2 className="font-semibold text-blue-950 mb-4">
            Personal Information
          </h2>

          <div className="grid md:grid-cols-2 gap-6 text-gray-600">
            <div className="space-y-4">
              <fieldset className="flex flex-col gap-2">
                <label className={labelClass}>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="e.g. Ishmael Kaunda"
                  className={inputClass}
                  required
                />
              </fieldset>

              {/* <fieldset className="flex flex-col gap-2">
                <label className={labelClass}>Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  placeholder="e.g. Kaunda"
                  className={inputClass}
                  required
                />
              </fieldset> */}

              <fieldset className="flex flex-col gap-2">
                <label className={labelClass}>Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  className={inputClass}
                  required
                >
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </fieldset>

              <fieldset className="flex flex-col gap-2">
                <label className={labelClass}>Date of Birth</label>
                <input
                  type="date"
                  name="birthDate"
                  value={formData.birthDate}
                  onChange={handleInputChange}
                  className={inputClass}
                  required
                />
              </fieldset>

              <fieldset className="flex flex-col gap-2">
                <label className={labelClass}>Relationship Type</label>
                <select
                  name="relationshipType"
                  value={formData.relationshipType}
                  onChange={handleInputChange}
                  className={inputClass}
                  required
                >
                  <option value="">Select relationship</option>
                  <option value="Parent">Parent</option>
                  <option value="Guardian">Guardian</option>
                  <option value="Other">Other</option>
                </select>
              </fieldset>
            </div>

            <div className="space-y-4">
              <fieldset className="flex flex-col gap-2">
                <label className={labelClass}>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="e.g. 0991234567"
                  className={inputClass}
                  required
                />
              </fieldset>

              <fieldset className="flex flex-col gap-2">
                <label className={labelClass}>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="parent@example.com"
                  className={inputClass}
                  required
                />
              </fieldset>

              <fieldset className="flex flex-col gap-2">
                <label className={labelClass}>Create Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Create a secure password"
                  className={inputClass}
                  minLength={8}
                  required
                />
              </fieldset>

              <fieldset className="flex flex-col gap-2">
                <label className={labelClass}>Home District</label>
                <input
                  type="text"
                  name="homeDistrict"
                  value={formData.homeDistrict}
                  onChange={handleInputChange}
                  placeholder="e.g. Blantyre"
                  className={inputClass}
                  required
                />
              </fieldset>

              <fieldset className="flex flex-col gap-2">
                <label className={labelClass}>Traditional Authority (TA)</label>
                <input
                  type="text"
                  name="TA"
                  value={formData.TA}
                  onChange={handleInputChange}
                  placeholder="e.g. Kapeni"
                  className={inputClass}
                  required
                />
              </fieldset>

              <fieldset className="flex flex-col gap-2">
                <label className={labelClass}>Home Village / Township</label>
                <input
                  type="text"
                  name="homeVillage"
                  value={formData.homeVillage}
                  onChange={handleInputChange}
                  placeholder="e.g. Soche East"
                  className={inputClass}
                  required
                />
              </fieldset>
            </div>
          </div>

          <hr className="border-black/10 my-8" />

          {/* Children */}
          <div className="mb-6">
            <h2 className="font-semibold text-blue-950 mb-2">
              Linked Children
            </h2>

            <p className="text-xs text-gray-500 mb-4">
              Enter the names of the children associated with this parent.
            </p>

            <div className="space-y-3">
              {children.map((child, index) => (
                <div key={index} className="flex items-center gap-3">
                  <input
                    type="text"
                    value={child}
                    onChange={(e) =>
                      handleChildChange(index, e.target.value)
                    }
                    placeholder={`Child ${index + 1} full name`}
                    className={inputClass}
                  />

                  {children.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeChild(index)}
                      className="p-2.5 rounded border border-red-200 text-red-600 hover:bg-red-50"
                      title="Remove child"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={addChild}
              className="flex items-center gap-2 text-blue-900 hover:text-blue-950 text-sm font-semibold mt-4"
            >
              <PlusIcon className="size-4" />
              Add another child
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 font-semibold text-white bg-blue-900 hover:bg-blue-950 disabled:opacity-60 disabled:cursor-not-allowed rounded text-center my-4"
          >
            {loading ? "Registering Parent..." : "Add Parent"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddParent;
