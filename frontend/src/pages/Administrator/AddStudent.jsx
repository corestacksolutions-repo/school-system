
import { useContext, useEffect, useState } from "react";
import { assets } from "../../assets/assets_admin/assets";
import { toast } from "react-toastify";
import { AdminContext } from "../../context/AdminContext";
import axios from "axios";
import {
  UserRound,
  Users,
  MapPin,
  BookOpen,
  House,
  Camera,
  GraduationCap,
  LockKeyhole,
  Mail,
  Trash2,
  FileImage,
} from "lucide-react";
import { AppContext } from "../../context/AppContext";

const AddStudent = () => {
  const { adminToken } = useContext(AdminContext);
  const {
    backendUrl
  } = useContext(AppContext)

  const [studentImg, setStudentImg] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const initialFormData = {
    name: "",
    email: "",
    password: "",
    gender: "Male",
    dob: "",
    admissionYear: new Date().getFullYear(),
    className: "",
    subjects: [],

    parentName: "",
    parentPhone: "",
    parentEmail: "",

    address: "",
    homeDistrict: "",
    homeVillage: "",

    accommodationType: "Day Scholar",
    hostel: "",
    roomNumber: "",
  };

  const [formData, setFormData] = useState(initialFormData);

  const availableSubjects = [
    "English",
    "Chichewa",
    "Mathematics",
    "Biology",
    "Chemistry",
    "Physics",
    "Agriculture",
    "Geography",
    "History",
    "Computer Studies",
    "Business Studies",
    "Life Skills",
    "Bible Knowledge",
  ];

  const availableClasses = ["Form 1", "Form 2", "Form 3", "Form 4"];

  useEffect(() => {
    if (!studentImg) {
      setImagePreview("");
      return;
    }

    const objectUrl = URL.createObjectURL(studentImg);
    setImagePreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [studentImg]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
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

    setStudentImg(file);
  };

  const handleSubjectChange = (subject) => {
    setFormData((prev) => {
      const alreadySelected = prev.subjects.includes(subject);

      return {
        ...prev,
        subjects: alreadySelected
          ? prev.subjects.filter((item) => item !== subject)
          : [...prev.subjects, subject],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!studentImg) {
      return toast.error("Please upload a student photograph.");
    }

    if (formData.password.length < 8) {
      return toast.error("Student password must be at least 8 characters.");
    }

    if (formData.subjects.length < 6) {
      return toast.error("A student must select at least 6 subjects.");
    }

    if (
      formData.accommodationType === "Boarding" &&
      (!formData.hostel.trim() || !formData.roomNumber.trim())
    ) {
      return toast.error("Please provide the hostel and room number.");
    }

    try {
      setIsSubmitting(true);

      const payload = new FormData();

      payload.append("image", studentImg);

      // Student information and login credentials
      payload.append("name", formData.name.trim());
      payload.append("email", formData.email.trim());
      payload.append("password", formData.password);
      payload.append("gender", formData.gender);
      payload.append("dob", formData.dob);
      payload.append("admissionYear", formData.admissionYear);
      payload.append("className", formData.className);
      payload.append("subjects", JSON.stringify(formData.subjects));

      // Parent / guardian contact information
      payload.append(
        "parent",
        JSON.stringify({
          name: formData.parentName.trim(),
          phone: formData.parentPhone.trim(),
          email: formData.parentEmail.trim(),
        })
      );

      // Residential information
      payload.append(
        "residence",
        JSON.stringify({
          address: formData.address.trim(),
          homeDistrict: formData.homeDistrict.trim(),
          homeVillage: formData.homeVillage.trim(),
        })
      );

      // Accommodation information
      payload.append(
        "accommodation",
        JSON.stringify({
          type: formData.accommodationType,
          hostel:
            formData.accommodationType === "Boarding"
              ? formData.hostel.trim()
              : "",
          roomNumber:
            formData.accommodationType === "Boarding"
              ? formData.roomNumber.trim()
              : "",
        })
      );

      const { data } = await axios.post(
        `${backendUrl}/api/admin/add-student`,
        payload,
        {
          headers: {
            adminToken,
          },
        }
      );

      if (data.success) {
        toast.success(data.message || "Student enrolled successfully!");

        setStudentImg(null);
        setFormData({
          ...initialFormData,
          admissionYear: new Date().getFullYear(),
        });

        const imageInput = document.getElementById("student-image");
        if (imageInput) imageInput.value = "";
      } else {
        toast.error(data.message || "Unable to enrol student.");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:border-[#5F6FFF] transition-colors";

  const labelClass = "text-sm font-medium text-gray-600";

  return (
    <form onSubmit={handleSubmit} className="m-5 w-full">
      <p className="mb-3 text-lg font-medium">Enroll New Student</p>

      <div className="bg-white px-8 py-8 border rounded-lg w-full max-w-5xl max-h-[85vh] overflow-y-auto">

        {/* Student Photograph */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Camera size={19} className="text-[#5F6FFF]" />
            <p className="font-medium text-gray-700">
              Student Photograph
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-5 border border-gray-200 rounded-xl p-5 bg-gray-50">
            <div className="w-28 h-28 rounded-xl overflow-hidden border bg-white flex items-center justify-center shrink-0">
              <img
                src={imagePreview || assets.upload_area}
                alt="Student preview"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 text-center sm:text-left">
              <p className="font-medium text-gray-700">
                Upload student profile picture
              </p>
              <p className="text-sm text-gray-400 mt-1">
                Choose a clear photograph of the student. JPG, PNG or WebP,
                maximum 5MB.
              </p>

              <div className="flex flex-wrap justify-center sm:justify-start gap-3 mt-4">
                <label
                  htmlFor="student-image"
                  className="flex items-center gap-2 bg-[#5F6FFF] text-white px-4 py-2 rounded-lg text-sm cursor-pointer hover:bg-blue-900 transition-all"
                >
                  <FileImage size={16} />
                  {studentImg ? "Change Photograph" : "Choose Photograph"}
                </label>

                {studentImg && (
                  <button
                    type="button"
                    onClick={() => {
                      setStudentImg(null);
                      const input = document.getElementById("student-image");
                      if (input) input.value = "";
                    }}
                    className="flex items-center gap-2 border border-red-200 text-red-500 px-4 py-2 rounded-lg text-sm hover:bg-red-50 transition-all"
                  >
                    <Trash2 size={16} />
                    Remove
                  </button>
                )}
              </div>

              <input
                id="student-image"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                hidden
                onChange={handleImageChange}
              />
            </div>
          </div>
        </div>

        {/* Student Information */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <UserRound size={19} className="text-[#5F6FFF]" />
            <p className="font-medium text-gray-700">
              Student Information
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600">
            <div className="flex flex-col gap-1">
              <label className={labelClass}>Student's Full Name</label>
              <input
                className={inputClass}
                type="text"
                name="name"
                placeholder="Enter full name"
                required
                value={formData.name}
                onChange={handleInputChange}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className={labelClass}>Gender</label>
              <select
                className={inputClass}
                name="gender"
                value={formData.gender}
                onChange={handleInputChange}
                required
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className={labelClass}>Date of Birth</label>
              <input
                className={inputClass}
                type="date"
                name="dob"
                required
                value={formData.dob}
                onChange={handleInputChange}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className={labelClass}>Admission Year</label>
              <input
                className={inputClass}
                type="number"
                name="admissionYear"
                min="2000"
                max="2100"
                required
                value={formData.admissionYear}
                onChange={handleInputChange}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className={labelClass}>Class / Form</label>
              <select
                className={inputClass}
                name="className"
                value={formData.className}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Class</option>
                {availableClasses.map((className) => (
                  <option key={className} value={className}>
                    {className}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Student Login Credentials */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <LockKeyhole size={19} className="text-[#5F6FFF]" />
            <p className="font-medium text-gray-700">
              Student Login Credentials
            </p>
          </div>

          <p className="text-sm text-gray-400 mb-4">
            These credentials will be used by the student to access their
            personal dashboard.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600">
            <div className="flex flex-col gap-1">
              <label className={labelClass}>Student Email Address</label>
              <div className="relative">
                <Mail
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  className={`${inputClass} w-full pl-10`}
                  type="email"
                  name="email"
                  placeholder="student@example.com"
                  required
                  autoComplete="off"
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className={labelClass}>Account Password</label>
              <div className="relative">
                <LockKeyhole
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  className={`${inputClass} w-full pl-10`}
                  type="password"
                  name="password"
                  placeholder="Minimum 8 characters"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={formData.password}
                  onChange={handleInputChange}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Subject Selection */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <BookOpen size={19} className="text-[#5F6FFF]" />
            <p className="font-medium text-gray-700">Subject Selection</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <p className="text-sm text-gray-400">
              Select the subjects the student will undertake.
            </p>

            <span
              className={`text-sm font-medium px-3 py-1 rounded-full ${
                formData.subjects.length >= 6
                  ? "bg-green-50 text-green-600"
                  : "bg-orange-50 text-orange-600"
              }`}
            >
              {formData.subjects.length} selected / Minimum 6
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {availableSubjects.map((subject) => {
              const selected = formData.subjects.includes(subject);

              return (
                <label
                  key={subject}
                  className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-all ${
                    selected
                      ? "border-[#5F6FFF] bg-blue-50"
                      : "border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={() => handleSubjectChange(subject)}
                    className="w-4 h-4 accent-[#5F6FFF]"
                  />
                  <span className="text-sm text-gray-600">{subject}</span>
                </label>
              );
            })}
          </div>

          {formData.subjects.length < 6 && (
            <p className="text-xs text-orange-500 mt-3">
              Please select at least {6 - formData.subjects.length} more
              subject(s).
            </p>
          )}
        </div>

        {/* Parent / Guardian Information */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Users size={19} className="text-[#5F6FFF]" />
            <p className="font-medium text-gray-700">
              Parent / Guardian Information
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600">
            <div className="flex flex-col gap-1">
              <label className={labelClass}>Parent / Guardian Name</label>
              <input
                className={inputClass}
                type="text"
                name="parentName"
                placeholder="Enter parent or guardian name"
                required
                value={formData.parentName}
                onChange={handleInputChange}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className={labelClass}>Contact Number</label>
              <input
                className={inputClass}
                type="tel"
                name="parentPhone"
                placeholder="e.g. +265 99 123 4567"
                required
                value={formData.parentPhone}
                onChange={handleInputChange}
              />
            </div>

            <div className="flex flex-col gap-1 md:col-span-2">
              <label className={labelClass}>Email Address (Optional)</label>
              <input
                className={inputClass}
                type="email"
                name="parentEmail"
                placeholder="Enter parent email address"
                value={formData.parentEmail}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </div>

        {/* Residential Information */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <MapPin size={19} className="text-[#5F6FFF]" />
            <p className="font-medium text-gray-700">
              Residential Information
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600">
            <div className="flex flex-col gap-1 md:col-span-2">
              <label className={labelClass}>Residential Address</label>
              <input
                className={inputClass}
                type="text"
                name="address"
                placeholder="Enter current residential address"
                value={formData.address}
                onChange={handleInputChange}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className={labelClass}>Home District</label>
              <input
                className={inputClass}
                type="text"
                name="homeDistrict"
                placeholder="e.g. Blantyre"
                value={formData.homeDistrict}
                onChange={handleInputChange}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className={labelClass}>Home Village</label>
              <input
                className={inputClass}
                type="text"
                name="homeVillage"
                placeholder="Enter home village"
                value={formData.homeVillage}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </div>

        {/* Accommodation Information */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <House size={19} className="text-[#5F6FFF]" />
            <p className="font-medium text-gray-700">
              Accommodation Information
            </p>
          </div>

          <div className="flex flex-col gap-1 text-gray-600">
            <label className={labelClass}>Accommodation Type</label>
            <select
              className={`${inputClass} max-w-md`}
              name="accommodationType"
              value={formData.accommodationType}
              onChange={handleInputChange}
            >
              <option value="Day Scholar">Day Scholar</option>
              <option value="Boarding">Boarding</option>
            </select>
          </div>

          {formData.accommodationType === "Boarding" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 text-gray-600">
              <div className="flex flex-col gap-1">
                <label className={labelClass}>Hostel</label>
                <input
                  className={inputClass}
                  type="text"
                  name="hostel"
                  placeholder="Enter hostel name"
                  required
                  value={formData.hostel}
                  onChange={handleInputChange}
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className={labelClass}>Room Number</label>
                <input
                  className={inputClass}
                  type="text"
                  name="roomNumber"
                  placeholder="Enter room number"
                  required
                  value={formData.roomNumber}
                  onChange={handleInputChange}
                />
              </div>
            </div>
          )}
        </div>

        {/* Submit */}
        <div className="flex justify-end border-t pt-5">
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-[#5F6FFF] px-10 py-3 text-white rounded-full hover:bg-blue-900 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Registering Student..." : "Enroll Student"}
          </button>
        </div>
      </div>
    </form>
  );
};

export default AddStudent;
