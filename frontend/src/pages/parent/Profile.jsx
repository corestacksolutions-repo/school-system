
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
    Users,
    GraduationCap,
} from "lucide-react";

import { ParentContext } from "../../context/ParentContext";
import { AppContext } from "../../context/AppContext";

const ParentProfile = () => {
    const {
        parentToken,
        parentData,
        getParentProfile
    } = useContext(ParentContext);

    const {
          backendUrl
        } = useContext(AppContext)

    const [isEdit, setIsEdit] = useState(false);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        phone: "",
        district: "",
        traditionalAuthority: "",
        village: "",
    });

    // Fetch teacher profile
        useEffect(() => {
            if (parentToken) {
                getParentProfile();
            }
        }, [parentToken]);

    // Keep form data in sync with the parent profile
    useEffect(() => {
        if (parentData) {
            setFormData({
                email: parentData.email || "",
                phone: parentData.phone || "",
                district: parentData.district || "",
                traditionalAuthority:
                    parentData.traditionalAuthority || "",
                village: parentData.village || "",
            });
        }
    }, [parentData]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleCancel = () => {
        setFormData({
            email: parentData?.email || "",
            phone: parentData?.phone || "",
            district: parentData?.district || "",
            traditionalAuthority:
                parentData?.traditionalAuthority || "",
            village: parentData?.village || "",
        });

        setIsEdit(false);
    };

    const handleSave = async () => {
        try {
            setLoading(true);

            const { data } = await axios.post(
                `${backendUrl}/api/parent/update-profile`,
                formData,
                {
                    headers: {
                        parentToken,
                    },
                }
            );

            if (data.success) {
                toast.success(data.message);
                setIsEdit(false);
                await getParentProfile();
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

    if (!parentData) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <p className="text-sm text-slate-500">
                    Loading parent profile...
                </p>
            </div>
        );
    }

    const fullName = parentData.name || "Parent";
    const children = parentData.children || [];

    return (
        <div className="w-full p-4 sm:p-6 lg:p-8">
            <div className="max-w-6xl mx-auto space-y-6">

                {/* Profile Header */}
                <div className="bg-white border border-slate-200 rounded-md p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-5">

                        <div className="w-24 h-24 rounded-full overflow-hidden bg-blue-50 border border-slate-200 flex items-center justify-center shrink-0">
                            {parentData.profileimage ? (
                                <img
                                    src={parentData.profileimage}
                                    alt={fullName}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <User className="w-10 h-10 text-blue-900" />
                            )}
                        </div>

                        <div className="flex-1">
                            <h1 className="text-xl font-bold text-blue-950">
                                {fullName}
                            </h1>

                            <p className="text-sm text-slate-500 mt-1">
                                Parent / Guardian Account
                            </p>

                            <div className="flex flex-wrap gap-2 mt-3">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-900 text-xs font-semibold">
                                    <ShieldCheck className="w-3.5 h-3.5" />
                                    {parentData.relationshipType || "Parent"}
                                </span>

                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold">
                                    <IdCard className="w-3.5 h-3.5" />
                                    {parentData.parentUID || parentData._id}
                                </span>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Personal Information */}
                <section className="bg-white border border-slate-200 rounded-md p-6">

                    <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">

                        <div>
                            <h2 className="text-base font-bold text-blue-950">
                                Personal Information
                            </h2>

                            <p className="text-xs text-slate-500 mt-1">
                                Your registered account information
                            </p>
                        </div>

                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">

                        <div>
                            <p className="text-xs text-slate-500 mb-1">
                                Full Name
                            </p>
                            <p className="text-sm font-semibold text-blue-950">
                                {parentData.name || "Not provided"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-500 mb-1">
                                Gender
                            </p>
                            <p className="text-sm font-semibold text-blue-950">
                                {parentData.gender || "Not provided"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-500 mb-1">
                                Date of Birth
                            </p>
                            <p className="text-sm font-semibold text-blue-950">
                                {parentData.dob
                                    ? new Date(parentData.dob).toLocaleDateString()
                                    : "Not provided"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-slate-500 mb-1">
                                Relationship Type
                            </p>
                            <p className="text-sm font-semibold text-blue-950">
                                {parentData.relationshipType || "Not provided"}
                            </p>
                        </div>

                    </div>
                </section>

                {/* Contact and Residential Information */}
                <section className="bg-white border border-slate-200 rounded-md p-6">

                    <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-100">

                        <div>
                            <h2 className="text-base font-bold text-blue-950">
                                Contact & Residential Details
                            </h2>

                            <p className="text-xs text-slate-500 mt-1">
                                Your contact information and place of residence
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

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">

                            <div>
                                <p className="text-xs text-slate-500 mb-1">
                                    Email Address
                                </p>
                                <p className="flex items-center gap-2 text-sm text-blue-950">
                                    <Mail className="w-4 h-4 text-blue-800" />
                                    {parentData.email || "Not provided"}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-slate-500 mb-1">
                                    Phone Number
                                </p>
                                <p className="flex items-center gap-2 text-sm text-blue-950">
                                    <Phone className="w-4 h-4 text-blue-800" />
                                    {parentData.phone || "Not provided"}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-slate-500 mb-1">
                                    District
                                </p>
                                <p className="text-sm text-blue-950">
                                    {parentData.district || "Not provided"}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-slate-500 mb-1">
                                    Traditional Authority
                                </p>
                                <p className="text-sm text-blue-950">
                                    {parentData.traditionalAuthority || "Not provided"}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-slate-500 mb-1">
                                    Village
                                </p>
                                <p className="flex items-center gap-2 text-sm text-blue-950">
                                    <MapPin className="w-4 h-4 text-blue-800" />
                                    {parentData.village || "Not provided"}
                                </p>
                            </div>

                        </div>

                    ) : (

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                            <div>
                                <label className="block text-xs font-semibold text-blue-950 mb-1.5">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-blue-950 mb-1.5">
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-blue-950 mb-1.5">
                                    District
                                </label>
                                <input
                                    type="text"
                                    name="district"
                                    value={formData.district}
                                    onChange={handleChange}
                                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-blue-950 mb-1.5">
                                    Traditional Authority
                                </label>
                                <input
                                    type="text"
                                    name="traditionalAuthority"
                                    value={formData.traditionalAuthority}
                                    onChange={handleChange}
                                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-blue-950 mb-1.5">
                                    Village
                                </label>
                                <input
                                    type="text"
                                    name="village"
                                    value={formData.village}
                                    onChange={handleChange}
                                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900"
                                />
                            </div>

                        </div>

                    )}
                </section>

                {/* Linked Children */}
                <section className="bg-white border border-slate-200 rounded-md p-6">

                    <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">

                        <div>
                            <h2 className="text-base font-bold text-blue-950">
                                Linked Children
                            </h2>

                            <p className="text-xs text-slate-500 mt-1">
                                Students associated with your parent account
                            </p>
                        </div>

                        <div className="flex items-center gap-2 text-blue-900">
                            <Users className="w-5 h-5" />
                            <span className="text-lg font-bold">
                                {children.length}
                            </span>
                        </div>

                    </div>

                    {children.length > 0 ? (

                        <div className="divide-y divide-slate-100">

                            {children.map((child, index) => (
                                <div
                                    key={child._id || child.id || index}
                                    className="flex items-center gap-3 py-4 first:pt-0 last:pb-0"
                                >

                                    <div className="w-11 h-11 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                                        <GraduationCap className="w-5 h-5 text-blue-900" />
                                    </div>

                                    <div className="min-w-0">
                                        <p className="text-sm font-semibold text-blue-950">
                                            {typeof child === "string"
                                                ? child
                                                : child.name || "Student"}
                                        </p>

                                        {typeof child !== "string" && (
                                            <p className="text-xs text-slate-500 mt-1">
                                                {child.className || "Class not provided"}
                                            </p>
                                        )}
                                    </div>

                                </div>
                            ))}

                        </div>

                    ) : (
                        <div className="py-8 text-center">
                            <Users className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                            <p className="text-sm font-medium text-slate-600">
                                No linked students found.
                            </p>
                            <p className="text-xs text-slate-400 mt-1">
                                Contact the school administration if you believe this is incorrect.
                            </p>
                        </div>
                    )}

                </section>

            </div>
        </div>
    );
};

export default ParentProfile;
