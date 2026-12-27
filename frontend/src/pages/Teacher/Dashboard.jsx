import { useState, useEffect } from "react";
import {
  LayoutGrid,
  User,
  BookOpen,
  Calendar,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  IdCard,
  Pencil,
  Check,
  Plus,
  Trash2,
  X,
  GraduationCap,
} from "lucide-react";

import teacher from '../../assets/images/campus-life/chisomo-banda.jpg'

const SAMPLE_TEACHER = {
  id: "TCH-001",
  firstname: "Chisomo",
  surname: "Banda",
  gender: "Female",
  birthdate: "1990-05-14",
  phone: "+265 999 123 456",
  email: "chisomo.banda@example.mw",
  homeDistrict: "Mzimba",
  homeVillage: "Ekwendeni",
  ta: "M'mbelwa",
  profilePicture: teacher,
  nationalIdPicture: "/images/ids/chisomo-banda-id.jpg",
  registeredDate: "2026-01-15",
  assignedClasses: [
    {
      className: "Form 1",
      subjects: ["Mathematics", "Physics"],
    },
    {
      className: "Form 2",
      subjects: ["Mathematics", "Computer Studies"],
    },
    {
      className: "Form 3",
      subjects: ["Additional Mathematics"],
    },
  ],
};

const NAV_ITEMS = [
  { id: "summary", label: "Summary", icon: LayoutGrid },
  { id: "personal", label: "Personal", icon: User },
  { id: "classes", label: "Classes & Subjects", icon: BookOpen },
  { id: "schedule", label: "Timetable", icon: Calendar },
];

function cloneAssignedClasses(classes = []) {
  return classes.map((entry) => ({
    className: entry.className || "",
    subjects: [...(entry.subjects || [])],
  }));
}

export default function TeacherPortalDashboard({
  teacher = SAMPLE_TEACHER,
  onSaveTeacher,
  onNavigate,
}) {
  const [profile, setProfile] = useState(teacher);
  const [activeNav, setActiveNav] = useState("summary");
  const [showIdModal, setShowIdModal] = useState(false);

  // Editable Contact & Address (phone, email, homeDistrict, ta, homeVillage)
  const [isEditingContact, setIsEditingContact] = useState(false);
  const [contactDraft, setContactDraft] = useState({
    phone: teacher.phone || "",
    email: teacher.email || "",
    homeDistrict: teacher.homeDistrict || "",
    ta: teacher.ta || "",
    homeVillage: teacher.homeVillage || "",
  });

  // Editable Assigned Classes & Subjects (1-3 classes)
  const [isEditingClasses, setIsEditingClasses] = useState(false);
  const [classesDraft, setClassesDraft] = useState(
    cloneAssignedClasses(teacher.assignedClasses)
  );
  const [classError, setClassError] = useState("");

  useEffect(() => {
    setProfile(teacher);
    setContactDraft({
      phone: teacher.phone || "",
      email: teacher.email || "",
      homeDistrict: teacher.homeDistrict || "",
      ta: teacher.ta || "",
      homeVillage: teacher.homeVillage || "",
    });
    setClassesDraft(cloneAssignedClasses(teacher.assignedClasses));
  }, [teacher]);

  const fullName = `${profile.firstname} ${profile.surname}`;
  const totalClasses = profile.assignedClasses?.length || 0;
  const totalLoads =
    profile.assignedClasses?.reduce(
      (sum, entry) => sum + (entry.subjects?.length || 0),
      0
    ) || 0;
  const uniqueSubjects = [
    ...new Set(
      (profile.assignedClasses || []).flatMap((entry) => entry.subjects || [])
    ),
  ];

  const commitUpdate = (updated) => {
    setProfile(updated);
    if (onSaveTeacher) {
      onSaveTeacher(updated);
    }
  };

  const handleSaveContact = () => {
    commitUpdate({
      ...profile,
      phone: contactDraft.phone.trim(),
      email: contactDraft.email.trim(),
      homeDistrict: contactDraft.homeDistrict.trim(),
      ta: contactDraft.ta.trim(),
      homeVillage: contactDraft.homeVillage.trim(),
    });
    setIsEditingContact(false);
  };

  const handleAddClass = () => {
    if (classesDraft.length >= 3) return;
    setClassesDraft((prev) => [...prev, { className: "", subjects: [""] }]);
  };

  const handleRemoveClass = (classIndex) => {
    if (classesDraft.length <= 1) return;
    setClassesDraft((prev) => prev.filter((_, idx) => idx !== classIndex));
  };

  const handleClassNameChange = (classIndex, value) => {
    setClassesDraft((prev) =>
      prev.map((entry, idx) =>
        idx === classIndex ? { ...entry, className: value } : entry
      )
    );
  };

  const handleAddSubject = (classIndex) => {
    setClassesDraft((prev) =>
      prev.map((entry, idx) =>
        idx === classIndex
          ? { ...entry, subjects: [...entry.subjects, ""] }
          : entry
      )
    );
  };

  const handleSubjectChange = (classIndex, subjectIndex, value) => {
    setClassesDraft((prev) =>
      prev.map((entry, idx) => {
        if (idx !== classIndex) return entry;
        return {
          ...entry,
          subjects: entry.subjects.map((subj, sIdx) =>
            sIdx === subjectIndex ? value : subj
          ),
        };
      })
    );
  };

  const handleRemoveSubject = (classIndex, subjectIndex) => {
    setClassesDraft((prev) =>
      prev.map((entry, idx) => {
        if (idx !== classIndex || entry.subjects.length <= 1) return entry;
        return {
          ...entry,
          subjects: entry.subjects.filter((_, sIdx) => sIdx !== subjectIndex),
        };
      })
    );
  };

  const handleSaveClasses = () => {
    const cleaned = classesDraft
      .map((entry) => ({
        className: entry.className.trim(),
        subjects: entry.subjects.map((s) => s.trim()).filter(Boolean),
      }))
      .filter((entry) => entry.className);

    if (cleaned.length === 0) {
      setClassError("At least one class with a name is required.");
      return;
    }

    if (cleaned.some((entry) => entry.subjects.length === 0)) {
      setClassError("Each assigned class needs at least one subject.");
      return;
    }

    commitUpdate({
      ...profile,
      assignedClasses: cleaned.slice(0, 3),
    });
    setClassError("");
    setIsEditingClasses(false);
  };

  const handleNavClick = (id) => {
    setActiveNav(id);
    if (onNavigate) onNavigate(id);
  };

  // Ring indicator: active class load out of max 3 assigned classes
  const maxClasses = 3;
  const pct = Math.min(Math.round((totalClasses / maxClasses) * 100), 100);
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (pct / 100) * circumference;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row min-h-screen bg-white border-x border-slate-200 shadow-sm">
        {/* Left Navigation Sidebar */}
        <aside className="w-full lg:w-64 shrink-0 bg-blue-950 text-white flex flex-col">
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
              Staff ID · {profile.id}
            </p>

            <span className="mt-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-yellow-700 text-white">
              <ShieldCheck className="w-3 h-3" />
              Verified Faculty
            </span>
          </div>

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

          <div className="p-4 border-t border-blue-900 space-y-2">
            <button
              type="button"
              onClick={() => setShowIdModal(true)}
              className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-md border border-blue-700 text-xs font-semibold text-blue-100 hover:bg-blue-900 transition-colors"
            >
              <IdCard className="w-3.5 h-3.5 text-yellow-500" />
              View National ID
            </button>
            <p className="text-[11px] text-blue-300 text-center">
              Registered {profile.registeredDate}
            </p>
          </div>
        </aside>

        {/* Main Content Grid */}
        <main className="flex-1 bg-slate-50 p-5 sm:p-6">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            {/* Center Column: Teacher Information + Contact & Origin */}
            <div className="xl:col-span-7 space-y-5">
              {/* Card 1: Teacher Information */}
              <section className="bg-white border border-slate-200 rounded-md p-6">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                  <div>
                    <h2 className="text-base font-bold text-blue-950">
                      Teacher Information
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Staff ID:{" "}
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
                      {profile.firstname}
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
                      Registered Date
                    </dt>
                    <dd className="col-span-2 font-semibold text-blue-800">
                      {profile.registeredDate}
                    </dd>
                  </div>
                </dl>
              </section>

              {/* Card 2: Contact & Origin Address (Editable) */}
              <section className="bg-white border border-slate-200 rounded-md p-6">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                  <div>
                    <h2 className="text-base font-bold text-blue-950">
                      Contact & Origin Details
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Phone, email, home district, T/A, and village
                    </p>
                  </div>

                  {!isEditingContact ? (
                    <button
                      type="button"
                      onClick={() => {
                        setContactDraft({
                          phone: profile.phone || "",
                          email: profile.email || "",
                          homeDistrict: profile.homeDistrict || "",
                          ta: profile.ta || "",
                          homeVillage: profile.homeVillage || "",
                        });
                        setIsEditingContact(true);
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
                        onClick={() => setIsEditingContact(false)}
                        className="px-2.5 py-1.5 rounded-md border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleSaveContact}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-blue-900 text-xs font-semibold text-white hover:bg-blue-950"
                      >
                        <Check className="w-3.5 h-3.5" />
                        Save
                      </button>
                    </div>
                  )}
                </div>

                {!isEditingContact ? (
                  <dl className="divide-y divide-slate-100 text-sm">
                    <div className="grid grid-cols-3 py-2.5">
                      <dt className="text-xs font-semibold text-slate-500">
                        Phone
                      </dt>
                      <dd className="col-span-2 text-slate-800 inline-flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-blue-800" />
                        {profile.phone}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 py-2.5">
                      <dt className="text-xs font-semibold text-slate-500">
                        Email
                      </dt>
                      <dd className="col-span-2 text-slate-800 inline-flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-blue-800" />
                        {profile.email}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 py-2.5">
                      <dt className="text-xs font-semibold text-slate-500">
                        Home District
                      </dt>
                      <dd className="col-span-2 text-slate-800">
                        {profile.homeDistrict}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 py-2.5">
                      <dt className="text-xs font-semibold text-slate-500">
                        T/A
                      </dt>
                      <dd className="col-span-2 text-slate-800">{profile.ta}</dd>
                    </div>
                    <div className="grid grid-cols-3 py-2.5">
                      <dt className="text-xs font-semibold text-slate-500">
                        Home Village
                      </dt>
                      <dd className="col-span-2 text-slate-800 inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-yellow-700" />
                        {profile.homeVillage}
                      </dd>
                    </div>
                  </dl>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-blue-950 mb-1">
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={contactDraft.phone}
                        onChange={(e) =>
                          setContactDraft((p) => ({
                            ...p,
                            phone: e.target.value,
                          }))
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
                        value={contactDraft.email}
                        onChange={(e) =>
                          setContactDraft((p) => ({
                            ...p,
                            email: e.target.value,
                          }))
                        }
                        className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-blue-950 mb-1">
                        Home District
                      </label>
                      <input
                        type="text"
                        value={contactDraft.homeDistrict}
                        onChange={(e) =>
                          setContactDraft((p) => ({
                            ...p,
                            homeDistrict: e.target.value,
                          }))
                        }
                        className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-blue-950 mb-1">
                        Traditional Authority (T/A)
                      </label>
                      <input
                        type="text"
                        value={contactDraft.ta}
                        onChange={(e) =>
                          setContactDraft((p) => ({ ...p, ta: e.target.value }))
                        }
                        className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-blue-950 mb-1">
                        Home Village
                      </label>
                      <input
                        type="text"
                        value={contactDraft.homeVillage}
                        onChange={(e) =>
                          setContactDraft((p) => ({
                            ...p,
                            homeVillage: e.target.value,
                          }))
                        }
                        className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900"
                      />
                    </div>
                  </div>
                )}
              </section>
            </div>

            {/* Right Column: Teaching Load Ring + Assigned Classes & Subjects */}
            <div className="xl:col-span-5 space-y-5">
              {/* Card 3: Teaching Load Summary */}
              <section className="bg-white border border-slate-200 rounded-md p-6">
                <h2 className="text-base font-bold text-blue-950 mb-4">
                  Teaching Allocation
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
                        {totalClasses}/{maxClasses}
                      </span>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-blue-950">
                      {uniqueSubjects.length} Unique Subjects
                    </p>
                    <p className="text-xs font-semibold text-yellow-700 mt-0.5">
                      {totalLoads} Class-Subject Assignments
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Maximum 3 assigned classes per teacher.
                    </p>
                  </div>
                </div>
              </section>

              {/* Card 4: Assigned Classes & Subjects (Editable) */}
              <section className="bg-white border border-slate-200 rounded-md p-6">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                  <h2 className="text-base font-bold text-blue-950">
                    Classes & Subjects
                  </h2>

                  {!isEditingClasses ? (
                    <button
                      type="button"
                      onClick={() => {
                        setClassError("");
                        setClassesDraft(cloneAssignedClasses(profile.assignedClasses));
                        setIsEditingClasses(true);
                      }}
                      className="text-xs font-semibold text-blue-900 hover:underline"
                    >
                      Edit
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      {classesDraft.length < 3 && (
                        <button
                          type="button"
                          onClick={handleAddClass}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-yellow-700 hover:underline"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Class
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setIsEditingClasses(false);
                          setClassError("");
                        }}
                        className="text-xs text-slate-600 hover:underline"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleSaveClasses}
                        className="px-2.5 py-1 rounded-md bg-blue-900 text-xs font-semibold text-white hover:bg-blue-950"
                      >
                        Save
                      </button>
                    </div>
                  )}
                </div>

                {classError && (
                  <p className="mb-3 text-xs font-medium text-red-700">
                    {classError}
                  </p>
                )}

                {!isEditingClasses ? (
                  <div className="divide-y divide-slate-100">
                    {profile.assignedClasses.map((entry, idx) => (
                      <div
                        key={`${entry.className}-${idx}`}
                        className="py-3 first:pt-0 last:pb-0 space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-blue-950">
                            {entry.className}
                          </span>
                          <span className="text-[11px] font-semibold text-yellow-700">
                            {entry.subjects.length}{" "}
                            {entry.subjects.length === 1 ? "subject" : "subjects"}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {entry.subjects.map((subject) => (
                            <span
                              key={subject}
                              className="px-2.5 py-0.5 rounded-sm text-xs font-medium text-blue-950 bg-slate-100 border border-slate-200"
                            >
                              {subject}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {classesDraft.map((entry, classIndex) => (
                      <div
                        key={classIndex}
                        className="p-3 rounded-md border border-slate-200 bg-slate-50/60 space-y-2.5"
                      >
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={entry.className}
                            onChange={(e) =>
                              handleClassNameChange(classIndex, e.target.value)
                            }
                            placeholder="Class (e.g., Form 1A)"
                            className="flex-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-blue-950 focus:outline-none focus:border-blue-900"
                          />
                          {classesDraft.length > 1 && (
                            <button
                              type="button"
                              onClick={() => handleRemoveClass(classIndex)}
                              className="p-1 text-red-700 hover:bg-red-50 rounded"
                              title="Remove class"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>

                        <div className="space-y-1.5">
                          {entry.subjects.map((subject, subjectIndex) => (
                            <div
                              key={subjectIndex}
                              className="flex items-center gap-1.5"
                            >
                              <input
                                type="text"
                                value={subject}
                                onChange={(e) =>
                                  handleSubjectChange(
                                    classIndex,
                                    subjectIndex,
                                    e.target.value
                                  )
                                }
                                placeholder="Subject"
                                className="flex-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs focus:outline-none focus:border-blue-900"
                              />
                              {entry.subjects.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleRemoveSubject(classIndex, subjectIndex)
                                  }
                                  className="p-1 text-red-700 hover:bg-red-50 rounded"
                                  title="Remove subject"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => handleAddSubject(classIndex)}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-900 hover:underline"
                        >
                          <Plus className="w-3 h-3" />
                          Add subject
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          </div>
        </main>
      </div>

      {/* National ID Modal */}
      {showIdModal && (
        <div className="fixed inset-0 z-50 bg-blue-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-md border border-slate-200 max-w-lg w-full p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-sm font-bold uppercase tracking-wide text-blue-950">
                National ID — {fullName}
              </h3>
              <button
                type="button"
                onClick={() => setShowIdModal(false)}
                className="p-1 rounded-md hover:bg-slate-100 text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {profile.nationalIdPicture ? (
              <img
                src={profile.nationalIdPicture}
                alt={`${fullName} National ID`}
                className="w-full max-h-96 object-contain rounded-md bg-slate-50 border border-slate-200"
              />
            ) : (
              <p className="text-sm text-slate-500 py-8 text-center">
                No National ID picture available.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}