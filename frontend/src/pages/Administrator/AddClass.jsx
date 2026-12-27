
import { useContext, useState } from "react";
import { AdminContext } from "../../context/AdminContext";
import { toast } from "react-toastify";
import axios from "axios";
import {
  School,
  Users,
  BookOpen,
  GraduationCap,
} from "lucide-react";

const AddClass = () => {
  const { backendUrl, adminToken } = useContext(AdminContext);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    schoolLevel: "Secondary",
    className: "",
    initialStudentCount: 0,
    subjects: [],
  });

  // Example subjects - these can eventually come from the database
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
    "Social Studies",
    "Expressive Arts",
    "Religious Education",
    "Creative Arts",
    "Environmental Studies",
  ];

  // Generate class options depending on school level
  const classOptions =
    formData.schoolLevel === "Primary"
      ? Array.from({ length: 8 }, (_, i) => `Standard ${i + 1}`)
      : Array.from({ length: 4 }, (_, i) => `Form ${i + 1}`);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "schoolLevel"
        ? { className: "", subjects: [] }
        : {}),
    }));
  };

  // Handle multiple subject selection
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

    if (!formData.className) {
      return toast.error("Please select a class.");
    }

    if (formData.subjects.length === 0) {
      return toast.error("Please select at least one subject.");
    }

    if (Number(formData.initialStudentCount) < 0) {
      return toast.error("Student count cannot be negative.");
    }

    try {
      setIsSubmitting(true);

      const payload = {
        schoolLevel: formData.schoolLevel,
        className: formData.className,
        initialStudentCount: Number(formData.initialStudentCount),
        subjects: formData.subjects,
      };

      const { data } = await axios.post(
        backendUrl + "/api/admin/add-class",
        payload,
        {
          headers: {
            adminToken,
          },
        }
      );

      if (data.success) {
        toast.success(data.message || "Class created successfully!");

        setFormData({
          schoolLevel: "Secondary",
          className: "",
          initialStudentCount: 0,
          subjects: [],
        });
      } else {
        toast.error(data.message || "Unable to create class.");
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

  return (
    <form onSubmit={handleSubmit} className="m-5 w-full">
      <p className="mb-3 text-lg font-medium">Create New Class</p>

      <div className="bg-white px-8 py-8 border rounded w-full max-w-4xl max-h-[85vh] overflow-y-auto">

        {/* Class Information */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <School size={19} className="text-[#5F6FFF]" />
            <p className="font-medium text-gray-700">
              Class Information
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600">

            {/* School Level */}
            <div className="flex flex-col gap-1">
              <label>School Level</label>

              <select
                name="schoolLevel"
                value={formData.schoolLevel}
                onChange={handleInputChange}
                className="border rounded px-3 py-2"
                required
              >
                <option value="Primary">Primary School</option>
                <option value="Secondary">Secondary School</option>
              </select>
            </div>

            {/* Class Name */}
            <div className="flex flex-col gap-1">
              <label>Class / Level</label>

              <select
                name="className"
                value={formData.className}
                onChange={handleInputChange}
                className="border rounded px-3 py-2"
                required
              >
                <option value="">Select Class</option>

                {classOptions.map((className) => (
                  <option key={className} value={className}>
                    {className}
                  </option>
                ))}
              </select>
            </div>

          </div>
        </div>

        {/* Student Count */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Users size={19} className="text-[#5F6FFF]" />
            <p className="font-medium text-gray-700">
              Initial Student Population
            </p>
          </div>

          <div className="max-w-md flex flex-col gap-1 text-gray-600">
            <label>Number of Students Currently Enrolled</label>

            <input
              type="number"
              name="initialStudentCount"
              min="0"
              value={formData.initialStudentCount}
              onChange={handleInputChange}
              className="border rounded px-3 py-2"
              required
            />

            <p className="text-xs text-gray-400 mt-1">
              This is the initial count during school setup. Future
              enrollments should update the class population automatically.
            </p>
          </div>
        </div>

        {/* Subjects */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <BookOpen size={19} className="text-[#5F6FFF]" />
            <p className="font-medium text-gray-700">
              Subjects Offered
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 mb-4">
            <p className="text-sm text-gray-400">
              Select the subjects taught in this class.
            </p>

            <span className="text-sm font-medium px-3 py-1 rounded-full bg-blue-50 text-blue-600">
              {formData.subjects.length} Selected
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

                  <span className="text-sm text-gray-600">
                    {subject}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end border-t pt-5">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 bg-[#5F6FFF] px-10 py-3 text-white rounded-full hover:bg-blue-900 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <GraduationCap size={18} />
            {isSubmitting ? "Creating Class..." : "Create Class"}
          </button>
        </div>

      </div>
    </form>
  );
};

export default AddClass;
