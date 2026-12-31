
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

import {
    User,
    Mail,
    Phone,
    MapPin,
    ShieldCheck,
    IdCard,
    GraduationCap,
    Pencil,
    Check,
    X,
    BookOpen,
    School
} from "lucide-react";

import { TeacherContext } from "../../context/TeacherContext";
import { AppContext } from "../../context/AppContext";


const TeacherProfile = () => {

    const {
        teacherToken,
        teacherData,
        getTeacherProfile,
    } = useContext(TeacherContext);

    const {
      backendUrl
    } = useContext(AppContext)


    const [isEdit, setIsEdit] = useState(false);
    const [showIdModal, setShowIdModal] = useState(false);
    const [loading, setLoading] = useState(false);

    // Temporary editable profile data
    const [formData, setFormData] = useState({});


    // Fetch teacher profile
    useEffect(() => {
        if (teacherToken) {
            getTeacherProfile();
        }
    }, [teacherToken]);


    // Populate editable fields when profile data is available
    useEffect(() => {
        if (teacherData) {
            setFormData({
                phone: teacherData.phone || "",
                email: teacherData.email || "",
                district: teacherData.district || "",
                traditionalAuthority: teacherData.traditionalAuthority || "",
                village: teacherData.village || "",
                assignedClasses: teacherData.assignedClasses || [],
                assignedSubjects: teacherData.assignedSubjects || []
            });
        }
    }, [teacherData]);


    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };


    // Handle array inputs (classes and subjects)
    const handleArrayChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
                .split(",")
                .map(item => item.trim())
                .filter(Boolean)
        }));
    };


    // Save profile updates
    const updateProfile = async () => {
        try {

            setLoading(true);

            const updateData = {
                phone: formData.phone,
                email: formData.email,
                district: formData.district,
                traditionalAuthority: formData.traditionalAuthority,
                village: formData.village,
                assignedClasses: formData.assignedClasses,
                assignedSubjects: formData.assignedSubjects
            };

            const { data } = await axios.post(
                `${backendUrl}/api/teacher/update-profile`,
                updateData,
                {
                    headers: {
                        teacherToken
                    }
                }
            );

            if (data.success) {

                toast.success(data.message || "Profile updated successfully.");

                setIsEdit(false);

                // Retrieve the latest profile from the database
                await getTeacherProfile();

            } else {
                toast.error(data.message);
            }

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                error.message ||
                "Unable to update profile."
            );

        } finally {
            setLoading(false);
        }
    };


    if (!teacherData) {
        return (
            <div className="p-6 text-gray-500">
                Loading teacher profile...
            </div>
        );
    }


    const totalClasses = teacherData.assignedClasses?.length || 0;
    const totalSubjects = teacherData.assignedSubjects?.length || 0;


    return (

        <div className="m-5 space-y-5">

            {/* Teacher Information */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">

                <div className="flex flex-col sm:flex-row gap-5 items-start">

                    <div className="w-32 h-32 shrink-0 rounded-lg overflow-hidden bg-blue-100">

                        {teacherData.profileimage ? (

                            <img
                                src={teacherData.profileimage}
                                alt={teacherData.name}
                                className="w-full h-full object-cover"
                            />

                        ) : (

                            <GraduationCap className="w-full h-full p-8 text-blue-900" />

                        )}

                    </div>


                    <div className="flex-1">

                        <h2 className="text-2xl font-semibold text-blue-950">
                            {teacherData.name}
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            {teacherData.email}
                        </p>

                        <div className="flex flex-wrap gap-2 mt-3">

                            <span className="bg-blue-50 text-blue-900 text-xs font-semibold px-3 py-1 rounded-full">
                                {teacherData.gender}
                            </span>

                            <span className="bg-yellow-50 text-yellow-800 text-xs font-semibold px-3 py-1 rounded-full inline-flex items-center gap-1">
                                <ShieldCheck size={14} />
                                Registered Teacher
                            </span>

                        </div>

                        <p className="text-sm text-gray-500 mt-3">
                            Staff ID: {teacherData.teacherUID || teacherData._id}
                        </p>

                    </div>

                </div>

                <div className="border-t border-gray-100 mt-6 pt-5">

                    <h3 className="font-semibold text-blue-950 mb-3">
                        Personal Information
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">

                        <div>
                            <p className="text-gray-500 text-xs mb-1">Full Name</p>
                            <p className="font-medium">{teacherData.name}</p>
                        </div>

                        <div>
                            <p className="text-gray-500 text-xs mb-1">Gender</p>
                            <p className="font-medium">{teacherData.gender}</p>
                        </div>

                        <div>
                            <p className="text-gray-500 text-xs mb-1">Date of Birth</p>
                            <p className="font-medium">
                                {teacherData.dob
                                    ? new Date(teacherData.dob).toLocaleDateString()
                                    : "Not provided"}
                            </p>
                        </div>

                        <div>
                            <p className="text-gray-500 text-xs mb-1">Date Joined</p>
                            <p className="font-medium">
                                {teacherData.dateJoined
                                    ? new Date(teacherData.dateJoined).toLocaleDateString()
                                    : "Not provided"}
                            </p>
                        </div>

                    </div>

                </div>

            </div>


            {/* Contact and Address */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">

                <div className="flex justify-between items-center mb-5">

                    <div>
                        <h3 className="text-base font-semibold text-blue-950">
                            Contact & Address Details
                        </h3>

                        <p className="text-xs text-gray-500 mt-1">
                            Your contact and residential information
                        </p>
                    </div>

                    {!isEdit ? (

                        <button
                            type="button"
                            onClick={() => setIsEdit(true)}
                            className="flex items-center gap-1.5 px-3 py-1.5 border border-blue-900 text-blue-900 rounded-md text-xs font-semibold hover:bg-blue-900 hover:text-white transition"
                        >
                            <Pencil size={14} />
                            Edit
                        </button>

                    ) : (

                        <div className="flex gap-2">

                            <button
                                type="button"
                                onClick={() => {
                                    setFormData({
                                        phone: teacherData.phone || "",
                                        email: teacherData.email || "",
                                        district: teacherData.district || "",
                                        traditionalAuthority: teacherData.traditionalAuthority || "",
                                        village: teacherData.village || "",
                                        assignedClasses: teacherData.assignedClasses || [],
                                        assignedSubjects: teacherData.assignedSubjects || []
                                    });
                                    setIsEdit(false);
                                }}
                                className="px-3 py-1.5 border rounded-md text-xs"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                disabled={loading}
                                onClick={updateProfile}
                                className="flex items-center gap-1 px-3 py-1.5 bg-blue-900 text-white rounded-md text-xs font-semibold disabled:opacity-50"
                            >
                                <Check size={14} />
                                {loading ? "Saving..." : "Save"}
                            </button>

                        </div>

                    )}

                </div>


                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                    {/* Phone */}
                    <div>

                        <label className="text-xs font-semibold text-gray-500">
                            Phone Number
                        </label>

                        {isEdit ? (

                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full mt-1 border rounded-md px-3 py-2 text-sm outline-none focus:border-blue-900"
                            />

                        ) : (

                            <p className="flex items-center gap-2 text-sm mt-2">
                                <Phone size={15} className="text-blue-900" />
                                {teacherData.phone}
                            </p>

                        )}

                    </div>


                    {/* Email */}
                    <div>

                        <label className="text-xs font-semibold text-gray-500">
                            Email Address
                        </label>

                        {isEdit ? (

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full mt-1 border rounded-md px-3 py-2 text-sm outline-none focus:border-blue-900"
                            />

                        ) : (

                            <p className="flex items-center gap-2 text-sm mt-2">
                                <Mail size={15} className="text-blue-900" />
                                {teacherData.email}
                            </p>

                        )}

                    </div>


                    {/* District */}
                    <div>

                        <label className="text-xs font-semibold text-gray-500">
                            Home District
                        </label>

                        {isEdit ? (

                            <input
                                type="text"
                                name="district"
                                value={formData.district}
                                onChange={handleChange}
                                className="w-full mt-1 border rounded-md px-3 py-2 text-sm outline-none focus:border-blue-900"
                            />

                        ) : (

                            <p className="text-sm mt-2">
                                {teacherData.district}
                            </p>

                        )}

                    </div>


                    {/* Traditional Authority */}
                    <div>

                        <label className="text-xs font-semibold text-gray-500">
                            Traditional Authority
                        </label>

                        {isEdit ? (

                            <input
                                type="text"
                                name="traditionalAuthority"
                                value={formData.traditionalAuthority}
                                onChange={handleChange}
                                className="w-full mt-1 border rounded-md px-3 py-2 text-sm outline-none focus:border-blue-900"
                            />

                        ) : (

                            <p className="text-sm mt-2">
                                {teacherData.traditionalAuthority}
                            </p>

                        )}

                    </div>


                    {/* Village */}
                    <div>

                        <label className="text-xs font-semibold text-gray-500">
                            Home Village
                        </label>

                        {isEdit ? (

                            <input
                                type="text"
                                name="village"
                                value={formData.village}
                                onChange={handleChange}
                                className="w-full mt-1 border rounded-md px-3 py-2 text-sm outline-none focus:border-blue-900"
                            />

                        ) : (

                            <p className="flex items-center gap-2 text-sm mt-2">
                                <MapPin size={15} className="text-yellow-700" />
                                {teacherData.village}
                            </p>

                        )}

                    </div>

                </div>

            </div>


            {/* Teaching Allocation */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">

                <h3 className="font-semibold text-blue-950 mb-4">
                    Teaching Allocation
                </h3>

                <div className="grid grid-cols-2 gap-4 mb-5">

                    <div className="bg-blue-50 p-4 rounded-lg">
                        <School className="text-blue-900 mb-2" size={22} />
                        <p className="text-2xl font-bold text-blue-950">
                            {totalClasses}
                        </p>
                        <p className="text-xs text-gray-500">
                            Assigned Classes
                        </p>
                    </div>

                    <div className="bg-yellow-50 p-4 rounded-lg">
                        <BookOpen className="text-yellow-700 mb-2" size={22} />
                        <p className="text-2xl font-bold text-blue-950">
                            {totalSubjects}
                        </p>
                        <p className="text-xs text-gray-500">
                            Assigned Subjects
                        </p>
                    </div>

                </div>


                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                    <div>

                        <label className="text-xs font-semibold text-gray-500">
                            Assigned Classes
                        </label>

                        {isEdit ? (

                            <textarea
                                value={formData.assignedClasses.join(", ")}
                                onChange={(e) =>
                                    handleArrayChange("assignedClasses", e.target.value)
                                }
                                placeholder="Form 1, Form 2, Form 3"
                                rows={3}
                                className="w-full mt-1 border rounded-md px-3 py-2 text-sm outline-none focus:border-blue-900"
                            />

                        ) : (

                            <div className="flex flex-wrap gap-2 mt-2">

                                {teacherData.assignedClasses?.length > 0 ? (

                                    teacherData.assignedClasses.map((item, index) => (

                                        <span
                                            key={index}
                                            className="bg-blue-50 text-blue-900 border border-blue-100 px-3 py-1 rounded-md text-xs font-medium"
                                        >
                                            {item}
                                        </span>

                                    ))

                                ) : (

                                    <p className="text-sm text-gray-400">
                                        No classes assigned.
                                    </p>

                                )}

                            </div>

                        )}

                    </div>


                    <div>

                        <label className="text-xs font-semibold text-gray-500">
                            Assigned Subjects
                        </label>

                        {isEdit ? (

                            <textarea
                                value={formData.assignedSubjects.join(", ")}
                                onChange={(e) =>
                                    handleArrayChange("assignedSubjects", e.target.value)
                                }
                                placeholder="Mathematics, Physics, Chemistry"
                                rows={3}
                                className="w-full mt-1 border rounded-md px-3 py-2 text-sm outline-none focus:border-blue-900"
                            />

                        ) : (

                            <div className="flex flex-wrap gap-2 mt-2">

                                {teacherData.assignedSubjects?.length > 0 ? (

                                    teacherData.assignedSubjects.map((item, index) => (

                                        <span
                                            key={index}
                                            className="bg-yellow-50 text-yellow-800 border border-yellow-100 px-3 py-1 rounded-md text-xs font-medium"
                                        >
                                            {item}
                                        </span>

                                    ))

                                ) : (

                                    <p className="text-sm text-gray-400">
                                        No subjects assigned.
                                    </p>

                                )}

                            </div>

                        )}

                    </div>

                </div>

            </div>


            {/* National ID */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">

                <div className="flex justify-between items-center">

                    <div>
                        <h3 className="font-semibold text-blue-950">
                            Identification
                        </h3>

                        <p className="text-xs text-gray-500 mt-1">
                            Registered identification document
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => setShowIdModal(true)}
                        className="flex items-center gap-2 px-3 py-2 border border-blue-900 text-blue-900 rounded-md text-xs font-semibold hover:bg-blue-900 hover:text-white transition"
                    >
                        <IdCard size={16} />
                        View National ID
                    </button>

                </div>

            </div>


            {/* National ID Modal */}
            {showIdModal && (

                <div className="fixed inset-0 z-50 bg-blue-950/60 flex items-center justify-center p-4">

                    <div className="bg-white rounded-lg max-w-lg w-full p-5 shadow-xl">

                        <div className="flex justify-between items-center border-b pb-3 mb-4">

                            <h3 className="font-semibold text-blue-950">
                                National ID - {teacherData.name}
                            </h3>

                            <button
                                type="button"
                                onClick={() => setShowIdModal(false)}
                                className="text-gray-500 hover:text-red-600"
                            >
                                <X size={20} />
                            </button>

                        </div>


                        {teacherData.idimage ? (

                            <img
                                src={teacherData.idimage}
                                alt={`${teacherData.name} National ID`}
                                className="w-full max-h-96 object-contain rounded-md bg-gray-50"
                            />

                        ) : (

                            <p className="text-center text-sm text-gray-500 py-8">
                                No National ID image available.
                            </p>

                        )}

                    </div>

                </div>

            )}

        </div>
    );
};

export default TeacherProfile;
