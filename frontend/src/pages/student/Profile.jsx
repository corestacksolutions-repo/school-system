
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
    Pencil,
    Check,
    X,
    BookOpen,
    GraduationCap,
} from "lucide-react";

import { StudentContext } from "../../context/StudentContext";
import { AppContext } from "../../context/AppContext";

const StudentProfile = () => {
    const {
        studentToken,
        studentData,
        getStudentProfile
    } = useContext(StudentContext);

    const {
              backendUrl
            } = useContext(AppContext)

    const [isEdit, setIsEdit] = useState(false);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
    });

    // Fetch teacher profile
            useEffect(() => {
                if (studentToken) {
                    getStudentProfile();
                }
            }, [studentToken]);

    useEffect(() => {
        if (studentData) {
            setFormData({
                email: studentData.email || "",
            });
        }
    }, [studentData]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleCancel = () => {
        setFormData({
            email: studentData?.email || "",
        });

        setIsEdit(false);
    };

    const handleSave = async () => {
        try {
            setLoading(true);

            const { data } = await axios.post(
                `${backendUrl}/api/student/update-profile`,
                formData,
                {
                    headers: {
                        studentToken,
                    },
                }
            );

            if (data.success) {
                toast.success(data.message);
                setIsEdit(false);
                await getStudentProfile();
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

    if (!studentData) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <p className="text-sm text-slate-500">
                    Loading student profile...
                </p>
            </div>
        );
    }

    const subjects = studentData.subjects || [];
    const parent = studentData.parent || {};

    return (
        <div className="w-full p-4 sm:p-6 lg:p-8">
            <div className="max-w-6xl mx-auto space-y-6">

                {/* Student Header */}
                <div className="bg-white border border-slate-200 rounded-md p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-5">

                        <div className="w-24 h-24 rounded-full overflow-hidden bg-blue-50 border border-slate-200 flex items-center justify-center shrink-0">
                            {studentData.profileimage ? (
                                <img
                                    src={studentData.profileimage}
                                    alt={studentData.name}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <User className="w-10 h-10 text-blue-900" />
                            )}
                        </div>

                        <div className="flex-1">
                            <h1 className="text-xl font-bold text-blue-950">
                                {studentData.name}
                            </h1>

                            <p className="text-sm text-slate-500 mt-1">
                                Student Account
                            </p>

                            <div className="flex flex-wrap gap-2 mt-3">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-900 text-xs font-semibold">
                                    <GraduationCap className="w-3.5 h-3.5" />
                                    {studentData.className}
                                </span>

                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold">
                                    <IdCard className="w-3.5 h-3.5" />
                                    {studentData.studentUID || studentData._id}
                                </span>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Student Information */}
                <section className="bg-white border border-slate-200 rounded-md p-6">

                    <div className="pb-4 mb-4 border-b border-slate-100">
                        <h2 className="text-base font-bold text-blue-950">
                            Student Information
                        </h2>

                        <p className="text-xs text-slate-500 mt-1">
                            Your registered personal and academic information
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">

                        <div>
                            <p className="text-xs text-slate-500 mb-1">
                                Full Name
                            </p>
                            <p className="text-sm font-semibold text-blue-950">
                                {studentData.name || "Not provided"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-500 mb-1">
                                Gender
                            </p>
                            <p className="text-sm font-semibold text-blue-950">
                                {studentData.gender || "Not provided"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-500 mb-1">
                                Date of Birth
                            </p>
                            <p className="text-sm font-semibold text-blue-950">
                                {studentData.dob
                                    ? new Date(studentData.dob).toLocaleDateString()
                                    : "Not provided"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-500 mb-1">
                                Admission Year
                            </p>
                            <p className="text-sm font-semibold text-blue-950">
                                {studentData.admissionYear || "Not provided"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-500 mb-1">
                                Class
                            </p>
                            <p className="text-sm font-semibold text-blue-900">
                                {studentData.className || "Not assigned"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-500 mb-1">
                                Accommodation
                            </p>
                            <p className="text-sm font-semibold text-blue-950">
                                {studentData.accommodation?.type || "Not provided"}
                            </p>
                        </div>

                        {studentData.accommodation?.type === "Boarding" && (
                            <>
                                <div>
                                    <p className="text-xs text-slate-500 mb-1">
                                        Hostel
                                    </p>
                                    <p className="text-sm font-semibold text-blue-950">
                                        {studentData.accommodation.hostel || "Not provided"}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-slate-500 mb-1">
                                        Room Number
                                    </p>
                                    <p className="text-sm font-semibold text-blue-950">
                                        {studentData.accommodation.roomNumber || "Not provided"}
                                    </p>
                                </div>
                            </>
                        )}

                    </div>
                </section>

                {/* Account Details */}
                <section className="bg-white border border-slate-200 rounded-md p-6">

                    <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-100">

                        <div>
                            <h2 className="text-base font-bold text-blue-950">
                                Account Details
                            </h2>

                            <p className="text-xs text-slate-500 mt-1">
                                Your student login information
                            </p>
                        </div>

                        {!isEdit ? (
                            <button
                                type="button"
                                onClick={() => setIsEdit(true)}
                                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-slate-300 text-xs font-semibold text-blue-900 hover:bg-slate-50"
                            >
                                <Pencil className="w-3.5 h-3.5" />
                                Edit
                            </button>
                        ) : (
                            <div className="flex items-center gap-2">

                                <button
                                    type="button"
                                    onClick={handleCancel}
                                    disabled={loading}
                                    className="inline-flex items-center gap-1 px-3 py-2 rounded-md border border-slate-300 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                                >
                                    <X className="w-3.5 h-3.5" />
                                    Cancel
                                </button>

                                <button
                                    type="button"
                                    onClick={handleSave}
                                    disabled={loading}
                                    className="inline-flex items-center gap-1 px-3 py-2 rounded-md bg-blue-900 text-xs font-semibold text-white hover:bg-blue-950 disabled:opacity-50"
                                >
                                    <Check className="w-3.5 h-3.5" />
                                    {loading ? "Saving..." : "Save"}
                                </button>

                            </div>
                        )}
                    </div>

                    {!isEdit ? (
                        <div>
                            <p className="text-xs text-slate-500 mb-1">
                                Email Address
                            </p>

                            <p className="flex items-center gap-2 text-sm text-blue-950">
                                <Mail className="w-4 h-4 text-blue-800" />
                                {studentData.email || "Not provided"}
                            </p>
                        </div>
                    ) : (
                        <div>
                            <label className="block text-xs font-semibold text-blue-950 mb-1.5">
                                Email Address
                            </label>

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full sm:max-w-md rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900"
                            />
                        </div>
                    )}
                </section>

                {/* Parent / Guardian Details */}
                <section className="bg-white border border-slate-200 rounded-md p-6">

                    <div className="pb-4 mb-4 border-b border-slate-100">
                        <h2 className="text-base font-bold text-blue-950">
                            Parent / Guardian Details
                        </h2>

                        <p className="text-xs text-slate-500 mt-1">
                            Your registered parent or guardian contact
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">

                        <div>
                            <p className="text-xs text-slate-500 mb-1">
                                Parent / Guardian Name
                            </p>
                            <p className="text-sm font-semibold text-blue-950">
                                {parent.name || "Not provided"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-500 mb-1">
                                Phone Number
                            </p>
                            <p className="flex items-center gap-2 text-sm text-blue-950">
                                <Phone className="w-4 h-4 text-blue-800" />
                                {parent.phone || "Not provided"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-500 mb-1">
                                Email Address
                            </p>
                            <p className="flex items-center gap-2 text-sm text-blue-950">
                                <Mail className="w-4 h-4 text-blue-800" />
                                {parent.email || "Not provided"}
                            </p>
                        </div>

                    </div>
                </section>

                {/* Residence */}
                <section className="bg-white border border-slate-200 rounded-md p-6">

                    <div className="pb-4 mb-4 border-b border-slate-100">
                        <h2 className="text-base font-bold text-blue-950">
                            Residential Information
                        </h2>

                        <p className="text-xs text-slate-500 mt-1">
                            Your registered home location
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">

                        <div>
                            <p className="text-xs text-slate-500 mb-1">
                                Home District
                            </p>
                            <p className="text-sm font-semibold text-blue-950">
                                {studentData.residence?.homeDistrict || "Not provided"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-500 mb-1">
                                Home Village
                            </p>
                            <p className="flex items-center gap-2 text-sm text-blue-950">
                                <MapPin className="w-4 h-4 text-blue-800" />
                                {studentData.residence?.homeVillage || "Not provided"}
                            </p>
                        </div>

                        <div className="sm:col-span-2">
                            <p className="text-xs text-slate-500 mb-1">
                                Address
                            </p>
                            <p className="text-sm text-blue-950">
                                {studentData.residence?.address || "Not provided"}
                            </p>
                        </div>

                    </div>
                </section>

                {/* Subjects */}
                <section className="bg-white border border-slate-200 rounded-md p-6">

                    <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">

                        <div>
                            <h2 className="text-base font-bold text-blue-950">
                                Enrolled Subjects
                            </h2>

                            <p className="text-xs text-slate-500 mt-1">
                                Subjects assigned to your class
                            </p>
                        </div>

                        <div className="flex items-center gap-2 text-blue-900">
                            <BookOpen className="w-5 h-5" />
                            <span className="text-lg font-bold">
                                {subjects.length}
                            </span>
                        </div>

                    </div>

                    {subjects.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                            {subjects.map((subject, index) => (
                                <span
                                    key={`${subject}-${index}`}
                                    className="px-3 py-2 rounded-md text-xs font-medium text-blue-950 bg-slate-100 border border-slate-200"
                                >
                                    {subject}
                                </span>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-slate-500">
                            No subjects have been assigned yet.
                        </p>
                    )}

                </section>

            </div>
        </div>
    );
};

export default StudentProfile;
