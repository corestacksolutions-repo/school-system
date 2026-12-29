
import React, { useContext, useEffect, useState } from "react";
import { ArrowLeft, Camera, FileImage, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { AdminContext } from "../../context/AdminContext";
import { AppContext } from "../../context/AppContext";

const classes = ["Form 1", "Form 2", "Form 3", "Form 4"];

const subjects = [
  "English",
  "Chichewa",
  "Mathematics",
  "Biology",
  "Chemistry",
  "Physics",
  "Computer Studies",
  "Geography",
  "History",
  "Agriculture",
  "Business Studies",
  "Bible Knowledge",
];

const AddTeacher = () => {
  const { adminToken } = useContext(AdminContext);
  const { backendUrl } = useContext(AppContext);

  const [formData, setFormData] = useState({
    fullName: "",
    password: "",
    email: "",
    phone: "",
    gender: "",
    dob: "",
    dateJoined: "",
    district: "",
    traditionalAuthority: "",
    village: "",
    assignedClasses: [],
    assignedSubjects: [],
  });

  // Actual File objects sent to the backend
  const [profileImage, setProfileImage] = useState(null);
  const [idImage, setIdImage] = useState(null);

  // Preview URLs used only by the frontend
  const [profilePreview, setProfilePreview] = useState("");
  const [idPreview, setIdPreview] = useState("");

  const [loading, setLoading] = useState(false);

  // Clean up preview URLs to avoid memory leaks
  useEffect(() => {
    return () => {
      if (profilePreview) URL.revokeObjectURL(profilePreview);
      if (idPreview) URL.revokeObjectURL(idPreview);
    };
  }, [profilePreview, idPreview]);

  // Handle normal input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle image selection
  const handleFileChange = (e, field) => {
    const file = e.target.files?.[0];

    if (!file) return;

    // Validate image type
    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file.");
      e.target.value = "";
      return;
    }

    // Validate image size (5MB maximum)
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

  // Handle class and subject selections
  const handleMultiSelect = (e, field) => {
    const { value, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [field]: checked
        ? [...prev[field], value]
        : prev[field].filter((item) => item !== value),
    }));
  };

  // Submit teacher registration
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.assignedClasses.length === 0) {
      toast.error("Please assign at least one class.");
      return;
    }

    if (formData.assignedSubjects.length === 0) {
      toast.error("Please assign at least one subject.");
      return;
    }

    if (!profileImage || !idImage) {
      toast.error("Please upload both the teacher's profile picture and national ID.");
      return;
    }

    if (!adminToken) {
      toast.error("Admin authentication token is missing. Please log in again.");
      return;
    }

    const payload = new FormData();

    payload.append("name", formData.fullName.trim());
    payload.append("email", formData.email.trim());
    payload.append("password", formData.password);
    payload.append("phone", formData.phone);
    payload.append("gender", formData.gender);
    payload.append("dob", formData.dob);
    payload.append("dateJoined", formData.dateJoined);
    payload.append("district", formData.district);
    payload.append("traditionalAuthority", formData.traditionalAuthority);
    payload.append("village", formData.village);

    payload.append(
      "assignedClasses",
      JSON.stringify(formData.assignedClasses)
    );

    payload.append(
      "assignedSubjects",
      JSON.stringify(formData.assignedSubjects)
    );

    // IMPORTANT: Append the actual File objects, not preview URLs.
    payload.append("profileimage", profileImage);
    payload.append("idimage", idImage);

    // Confirm that the files are actually in FormData
    console.log("Profile image:", payload.get("profileimage"));
    console.log("National ID image:", payload.get("idimage"));

    try {
      setLoading(true);

      const { data } = await axios.post(
        `${backendUrl}/api/admin/add-teacher`,
        payload,
        {
          headers: {
            adminToken,
          },
        }
      );

      console.log(data)
      console.log(data.success)

      if (data.success) {
        toast.success(data.message || "Teacher registered successfully.");

        // Reset form after successful registration
        setFormData({
          fullName: "",
          password: "",
          email: "",
          phone: "",
          gender: "",
          dob: "",
          dateJoined: "",
          district: "",
          traditionalAuthority: "",
          village: "",
          assignedClasses: [],
          assignedSubjects: [],
        });

        setProfileImage(null);
        setIdImage(null);
        setProfilePreview("");
        setIdPreview("");

        // Reset file inputs
        document.querySelectorAll('input[type="file"]').forEach((input) => {
          input.value = "";
        });
      } else {
        toast.error(data.message || "Unable to register teacher.");
      }
    } catch (error) {
      console.error("Teacher registration error:", error);

      toast.error(
        error.response?.data?.message ||
        error.message ||
        "Something went wrong while registering the teacher."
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
          New Teacher
        </h1>

        <Link
          to="/teachers"
          className="flex items-center gap-1 text-yellow-700 font-semibold mb-6"
        >
          <ArrowLeft className="size-4" />
          Back
        </Link>

        <form
          onSubmit={handleSubmit}
          className="shadow border border-black/10 rounded p-6"
        >
          {/* Upload section */}
          <div className="mb-8">
            <h2 className="font-semibold text-blue-950 mb-4">
              Teacher Identification
            </h2>

            <div className="grid sm:grid-cols-2 gap-6">
              {/* Profile picture */}
              <div className="border border-dashed border-gray-300 rounded-lg p-5 flex flex-col items-center justify-center text-center">
                <div className="w-28 h-28 rounded-full bg-gray-100 border overflow-hidden flex items-center justify-center mb-3">
                  {profilePreview ? (
                    <img
                      src={profilePreview}
                      alt="Teacher profile preview"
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
                    onChange={(e) =>
                      handleFileChange(e, "idimage")
                    }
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

          {/* Personal and contact details */}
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

              <fieldset className="flex flex-col gap-2">
                <label className={labelClass}>Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="***********"
                  className={inputClass}
                  required
                />
              </fieldset>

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
                  name="dob"
                  value={formData.dob}
                  onChange={handleInputChange}
                  className={inputClass}
                  required
                />
              </fieldset>

              <fieldset className="flex flex-col gap-2">
                <label className={labelClass}>Date Joined School</label>
                <input
                  type="date"
                  name="dateJoined"
                  value={formData.dateJoined}
                  onChange={handleInputChange}
                  className={inputClass}
                  required
                />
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
                  placeholder="teacher@example.com"
                  className={inputClass}
                  required
                />
              </fieldset>

              <fieldset className="flex flex-col gap-2">
                <label className={labelClass}>Home District</label>
                <input
                  type="text"
                  name="district"
                  value={formData.district}
                  onChange={handleInputChange}
                  placeholder="e.g. Blantyre"
                  className={inputClass}
                  required
                />
              </fieldset>

              <fieldset className="flex flex-col gap-2">
                <label className={labelClass}>
                  Traditional Authority (TA)
                </label>
                <input
                  type="text"
                  name="traditionalAuthority"
                  value={formData.traditionalAuthority}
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
                  name="village"
                  value={formData.village}
                  onChange={handleInputChange}
                  placeholder="e.g. Soche East"
                  className={inputClass}
                  required
                />
              </fieldset>
            </div>
          </div>

          <hr className="border-black/10 my-8" />

          {/* Assigned classes */}
          <div className="mb-8">
            <h2 className="font-semibold text-blue-950 mb-2">
              Assigned Classes
            </h2>

            <p className="text-xs text-gray-500 mb-4">
              Select all classes this teacher will be responsible for.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {classes.map((className) => (
                <label
                  key={className}
                  className="flex items-center gap-2 border border-black/10 rounded p-3 text-sm text-gray-600 cursor-pointer hover:bg-blue-50"
                >
                  <input
                    type="checkbox"
                    value={className}
                    checked={formData.assignedClasses.includes(className)}
                    onChange={(e) =>
                      handleMultiSelect(e, "assignedClasses")
                    }
                    className="accent-blue-900 size-4"
                  />
                  {className}
                </label>
              ))}
            </div>

            <p className="text-xs text-gray-500 mt-3">
              Selected: {formData.assignedClasses.length}
            </p>
          </div>

          {/* Assigned subjects */}
          <div className="mb-6">
            <h2 className="font-semibold text-blue-950 mb-2">
              Assigned Subjects
            </h2>

            <p className="text-xs text-gray-500 mb-4">
              Select all subjects this teacher will teach.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {subjects.map((subject) => (
                <label
                  key={subject}
                  className="flex items-center gap-2 border border-black/10 rounded p-3 text-sm text-gray-600 cursor-pointer hover:bg-blue-50"
                >
                  <input
                    type="checkbox"
                    value={subject}
                    checked={formData.assignedSubjects.includes(subject)}
                    onChange={(e) =>
                      handleMultiSelect(e, "assignedSubjects")
                    }
                    className="accent-blue-900 size-4"
                  />
                  {subject}
                </label>
              ))}
            </div>

            <p className="text-xs text-gray-500 mt-3">
              Selected: {formData.assignedSubjects.length}
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 font-semibold text-white bg-blue-900 hover:bg-blue-950 disabled:opacity-60 disabled:cursor-not-allowed rounded text-center my-4"
          >
            {loading ? "Registering Teacher..." : "Add Teacher"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddTeacher;
