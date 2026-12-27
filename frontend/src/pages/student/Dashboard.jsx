

import { useState, useEffect } from "react";
import {
  LayoutGrid,
  User,
  BookOpen,
  FileText,
  Mail,
  Phone,
  MapPin,
  Pencil,
  Check,
  Plus,
  X,
  GraduationCap,
} from "lucide-react";

const SAMPLE_STUDENT = {
  id: "STU-2026-0412",
  name: "Tadala",
  surname: "Phiri",
  gender: "Male",
  birthdate: "2010-08-22",
  status: "Active",
  className: "Form 3B",
  admissionYear: "2024",
  profilePicture: "/images/students/tadala-phiri.jpg",
  subjects: [
    "Mathematics",
    "English",
    "Chichewa",
    "Physics",
    "Chemistry",
    "Biology",
    "Geography",
    "Computer Studies",
  ],
  parent: {
    name: "Grace",
    surname: "Phiri",
    relationship: "Mother",
    phone: "+265 888 456 789",
    email: "grace.phiri@example.mw",
    district: "Mzimba",
    villageOrStreet: "Luwinga, Plot 142",
    address: "P.O. Box 310, Mzuzu",
  },
};

const NAV_ITEMS = [
  { id: "summary", label: "Summary", icon: LayoutGrid },
  { id: "personal", label: "Personal", icon: User },
  { id: "academics", label: "Subjects", icon: BookOpen },
  { id: "exams", label: "Exam History", icon: FileText },
];

export default function StudentPortalProfile({
  student = SAMPLE_STUDENT,
  onSaveStudent,
  onNavigate,
}) {
  const [profile, setProfile] = useState(student);
  const [activeNav, setActiveNav] = useState("summary");

  // Edit states for Parent/Guardian and Subjects
  const [isEditingParent, setIsEditingParent] = useState(false);
  const [parentDraft, setParentDraft] = useState({ ...student.parent });

  const [isEditingSubjects, setIsEditingSubjects] = useState(false);
  const [subjectsDraft, setSubjectsDraft] = useState([...student.subjects]);
  const [newSubject, setNewSubject] = useState("");

  useEffect(() => {
    setProfile(student);
    setParentDraft({ ...student.parent });
    setSubjectsDraft([...student.subjects]);
  }, [student]);

  const fullName = `${profile.name} ${profile.surname}`;
  const parentFullName = `${profile.parent.name} ${profile.parent.surname}`;

  const commitUpdate = (updated) => {
    setProfile(updated);
    if (onSaveStudent) {
      onSaveStudent(updated);
    }
  };

  const handleSaveParent = () => {
    commitUpdate({
      ...profile,
      parent: {
        ...profile.parent,
        ...parentDraft,
        name: parentDraft.name.trim(),
        surname: parentDraft.surname.trim(),
        phone: parentDraft.phone.trim(),
        email: parentDraft.email.trim(),
        district: parentDraft.district.trim(),
        villageOrStreet: parentDraft.villageOrStreet.trim(),
        address: parentDraft.address.trim(),
      },
    });
    setIsEditingParent(false);
  };

  const handleAddSubject = () => {
    const trimmed = newSubject.trim();
    if (!trimmed || subjectsDraft.includes(trimmed)) return;
    setSubjectsDraft((prev) => [...prev, trimmed]);
    setNewSubject("");
  };

  const handleRemoveSubject = (subjectToRemove) => {
    setSubjectsDraft((prev) => prev.filter((s) => s !== subjectToRemove));
  };

  const handleSaveSubjects = () => {
    commitUpdate({
      ...profile,
      subjects: subjectsDraft,
    });
    setIsEditingSubjects(false);
  };

  const handleNavClick = (id) => {
    setActiveNav(id);
    if (onNavigate) onNavigate(id);
  };

  // Ring progress visual (representing active subject enrollment out of standard 10 max)
  const maxSubjects = 10;
  const pct = Math.min(Math.round((profile.subjects.length / maxSubjects) * 100), 100);
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (pct / 100) * circumference;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row min-h-screen bg-white border-x border-slate-200 shadow-sm">
        {/* Left Navigation Sidebar (Workday-inspired) */}
        <aside className="w-full lg:w-64 shrink-0 bg-blue-950 text-white flex flex-col">
          {/* Student Avatar & Identity */}
          <div className="px-6 pt-8 pb-6 flex flex-col items-center text-center border-b border-blue-900">
            <div className="w-28 h-28 rounded-full border-4 border-white/90 bg-blue-900 overflow-hidden flex items-center justify-center shadow-md mb-4">
              {profile.profilePicture ? (
                <img
                  src={profile.profilePicture}
                  alt={fullName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <GraduationCap className="w-12 h-12 text-blue-200" />
              )}
            </div>

            <h1 className="text-lg font-bold tracking-tight text-white">
              {fullName}
            </h1>
            <p className="text-xs text-blue-200 mt-1">
              {profile.className} · {profile.id}
            </p>

            <span className="mt-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-yellow-700 text-white">
              {profile.status} Student
            </span>
          </div>

          {/* Sidebar Nav */}
          <nav className="flex-1 py-4 px-3 space-y-1">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const isActive = activeNav === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNavClick(id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-blue-800 text-white border-l-4 border-yellow-700"
                      : "text-blue-100 hover:bg-blue-900/70 hover:text-white border-l-4 border-transparent"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>

          <div className="p-4 border-t border-blue-900 text-[11px] text-blue-300">
            Admitted {profile.admissionYear}
          </div>
        </aside>

        {/* Main Content Grid */}
        <main className="flex-1 bg-slate-50 p-5 sm:p-6">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            {/* Center Column: Student Info + Parent Details */}
            <div className="xl:col-span-7 space-y-5">
              {/* Card 1: Student Information */}
              <section className="bg-white border border-slate-200 rounded-md p-6">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                  <div>
                    <h2 className="text-base font-bold text-blue-950">
                      Student Information
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Student ID:{" "}
                      <span className="font-semibold text-slate-700">
                        {profile.id}
                      </span>
                    </p>
                  </div>
                </div>

                <dl className="divide-y divide-slate-100 text-sm">
                  <div className="grid grid-cols-3 py-2.5">
                    <dt className="text-xs font-semibold text-slate-500">
                      First Name
                    </dt>
                    <dd className="col-span-2 font-medium text-blue-950">
                      {profile.name}
                    </dd>
                  </div>
                  <div className="grid grid-cols-3 py-2.5">
                    <dt className="text-xs font-semibold text-slate-500">
                      Surname
                    </dt>
                    <dd className="col-span-2 font-medium text-blue-950">
                      {profile.surname}
                    </dd>
                  </div>
                  <div className="grid grid-cols-3 py-2.5">
                    <dt className="text-xs font-semibold text-slate-500">
                      Gender
                    </dt>
                    <dd className="col-span-2 text-slate-800">
                      {profile.gender}
                    </dd>
                  </div>
                  <div className="grid grid-cols-3 py-2.5">
                    <dt className="text-xs font-semibold text-slate-500">
                      Date of Birth
                    </dt>
                    <dd className="col-span-2 text-slate-800">
                      {profile.birthdate}
                    </dd>
                  </div>
                  <div className="grid grid-cols-3 py-2.5">
                    <dt className="text-xs font-semibold text-slate-500">
                      Class
                    </dt>
                    <dd className="col-span-2 font-semibold text-blue-800">
                      {profile.className}
                    </dd>
                  </div>
                  <div className="grid grid-cols-3 py-2.5">
                    <dt className="text-xs font-semibold text-slate-500">
                      Student Status
                    </dt>
                    <dd className="col-span-2 text-slate-800">
                      {profile.status}
                    </dd>
                  </div>
                </dl>
              </section>

              {/* Card 2: Parent / Guardian Details */}
              <section className="bg-white border border-slate-200 rounded-md p-6">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                  <div>
                    <h2 className="text-base font-bold text-blue-950">
                      Parent / Guardian Details
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Primary emergency & billing contact
                    </p>
                  </div>

                  {!isEditingParent ? (
                    <button
                      type="button"
                      onClick={() => {
                        setParentDraft({ ...profile.parent });
                        setIsEditingParent(true);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-300 text-xs font-semibold text-blue-900 hover:border-blue-900 transition-colors"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      Edit
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setIsEditingParent(false)}
                        className="px-2.5 py-1.5 rounded-md border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleSaveParent}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-blue-900 text-xs font-semibold text-white hover:bg-blue-950"
                      >
                        <Check className="w-3.5 h-3.5" />
                        Save
                      </button>
                    </div>
                  )}
                </div>

                {!isEditingParent ? (
                  <dl className="divide-y divide-slate-100 text-sm">
                    <div className="grid grid-cols-3 py-2.5">
                      <dt className="text-xs font-semibold text-slate-500">
                        Full Name
                      </dt>
                      <dd className="col-span-2 font-medium text-blue-950">
                        {parentFullName}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 py-2.5">
                      <dt className="text-xs font-semibold text-slate-500">
                        Phone
                      </dt>
                      <dd className="col-span-2 text-slate-800 inline-flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-blue-800" />
                        {profile.parent.phone}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 py-2.5">
                      <dt className="text-xs font-semibold text-slate-500">
                        Email
                      </dt>
                      <dd className="col-span-2 text-slate-800 inline-flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-blue-800" />
                        {profile.parent.email}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 py-2.5">
                      <dt className="text-xs font-semibold text-slate-500">
                        District
                      </dt>
                      <dd className="col-span-2 text-slate-800">
                        {profile.parent.district}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 py-2.5">
                      <dt className="text-xs font-semibold text-slate-500">
                        Village / Street
                      </dt>
                      <dd className="col-span-2 text-slate-800 inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-yellow-700" />
                        {profile.parent.villageOrStreet}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 py-2.5">
                      <dt className="text-xs font-semibold text-slate-500">
                        Postal Address
                      </dt>
                      <dd className="col-span-2 text-slate-800">
                        {profile.parent.address}
                      </dd>
                    </div>
                  </dl>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-blue-950 mb-1">
                        First Name
                      </label>
                      <input
                        type="text"
                        value={parentDraft.name}
                        onChange={(e) =>
                          setParentDraft((p) => ({ ...p, name: e.target.value }))
                        }
                        className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-blue-950 mb-1">
                        Surname
                      </label>
                      <input
                        type="text"
                        value={parentDraft.surname}
                        onChange={(e) =>
                          setParentDraft((p) => ({
                            ...p,
                            surname: e.target.value,
                          }))
                        }
                        className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-blue-950 mb-1">
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={parentDraft.phone}
                        onChange={(e) =>
                          setParentDraft((p) => ({ ...p, phone: e.target.value }))
                        }
                        className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-blue-950 mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        value={parentDraft.email}
                        onChange={(e) =>
                          setParentDraft((p) => ({ ...p, email: e.target.value }))
                        }
                        className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-blue-950 mb-1">
                        District
                      </label>
                      <input
                        type="text"
                        value={parentDraft.district}
                        onChange={(e) =>
                          setParentDraft((p) => ({
                            ...p,
                            district: e.target.value,
                          }))
                        }
                        className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-blue-950 mb-1">
                        Village / Street
                      </label>
                      <input
                        type="text"
                        value={parentDraft.villageOrStreet}
                        onChange={(e) =>
                          setParentDraft((p) => ({
                            ...p,
                            villageOrStreet: e.target.value,
                          }))
                        }
                        className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-blue-950 mb-1">
                        Postal Address
                      </label>
                      <input
                        type="text"
                        value={parentDraft.address}
                        onChange={(e) =>
                          setParentDraft((p) => ({
                            ...p,
                            address: e.target.value,
                          }))
                        }
                        className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900"
                      />
                    </div>
                  </div>
                )}
              </section>
            </div>

            {/* Right Column: Enrollment Ring + Subjects + Home Summary */}
            <div className="xl:col-span-5 space-y-5">
              {/* Card 3: Academic Enrollment Summary */}
              <section className="bg-white border border-slate-200 rounded-md p-6">
                <h2 className="text-base font-bold text-blue-950 mb-4">
                  Enrollment Summary
                </h2>

                <div className="flex items-center gap-5">
                  <div className="relative w-20 h-20 shrink-0">
                    <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
                      <circle
                        cx="40"
                        cy="40"
                        r={radius}
                        fill="none"
                        stroke="#e2e8f0"
                        strokeWidth="7"
                      />
                      <circle
                        cx="40"
                        cy="40"
                        r={radius}
                        fill="none"
                        stroke="#1e3a8a"
                        strokeWidth="7"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={dashOffset}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-sm font-bold text-blue-950">
                        {profile.subjects.length}
                      </span>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-blue-950">
                      {profile.className}
                    </p>
                    <p className="text-xs font-semibold text-yellow-700 mt-0.5">
                      {profile.subjects.length} Enrolled Subjects
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Exam results are managed in the Exam History panel.
                    </p>
                  </div>
                </div>
              </section>

              {/* Card 4: Subjects Taken (Pill List inspired by Skills card) */}
              <section className="bg-white border border-slate-200 rounded-md p-6">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                  <h2 className="text-base font-bold text-blue-950">
                    Subjects Taken
                  </h2>

                  {!isEditingSubjects ? (
                    <button
                      type="button"
                      onClick={() => {
                        setSubjectsDraft([...profile.subjects]);
                        setIsEditingSubjects(true);
                      }}
                      className="text-xs font-semibold text-blue-900 hover:underline"
                    >
                      Edit
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setIsEditingSubjects(false);
                          setNewSubject("");
                        }}
                        className="text-xs text-slate-600 hover:underline"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleSaveSubjects}
                        className="px-2.5 py-1 rounded-md bg-blue-900 text-xs font-semibold text-white hover:bg-blue-950"
                      >
                        Save
                      </button>
                    </div>
                  )}
                </div>

                {!isEditingSubjects ? (
                  <div className="flex flex-wrap gap-2">
                    {profile.subjects.map((subject) => (
                      <span
                        key={subject}
                        className="px-3 py-1 rounded-sm text-xs font-medium text-blue-950 bg-slate-100 border border-slate-200"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newSubject}
                        onChange={(e) => setNewSubject(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleAddSubject();
                          }
                        }}
                        placeholder="Add subject (e.g., History)"
                        className="flex-1 rounded-md border border-slate-300 px-3 py-1.5 text-xs focus:outline-none focus:border-blue-900"
                      />
                      <button
                        type="button"
                        onClick={handleAddSubject}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-blue-950 text-white text-xs font-semibold hover:bg-blue-900"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Add
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {subjectsDraft.map((subject) => (
                        <span
                          key={subject}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm text-xs font-medium text-blue-950 bg-slate-100 border border-slate-300"
                        >
                          {subject}
                          <button
                            type="button"
                            onClick={() => handleRemoveSubject(subject)}
                            className="text-slate-500 hover:text-red-700"
                            title="Remove subject"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}