
import { useState, useEffect } from "react";
import {
  LayoutGrid,
  User,
  Users,
  FileText,
  Mail,
  Phone,
  MapPin,
  Pencil,
  Check,
  GraduationCap,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";

const RELATIONSHIP_OPTIONS = [
  "Mother",
  "Father",
  "Legal Guardian",
  "Aunt",
  "Uncle",
  "Grandparent",
  "Sibling",
  "Other",
];

const SAMPLE_PARENT = {
  id: "PRT-2026-019",
  name: "Grace",
  surname: "Phiri",
  phone: "+265 888 456 789",
  email: "grace.phiri@example.mw",
  district: "Mzimba",
  villageOrStreet: "Luwinga, Plot 142",
  address: "P.O. Box 310, Mzuzu",
  profilePicture: "",
  registeredDate: "2024-01-10",
  status: "Active",
  linkedStudents: [
    {
      id: "STU-2026-0412",
      name: "Tadala",
      surname: "Phiri",
      className: "Form 3B",
      gender: "Male",
      status: "Active",
      subjectsCount: 8,
      relationship: "Mother",
    },
    {
      id: "STU-2026-0589",
      name: "Thandiwe",
      surname: "Phiri",
      className: "Form 1A",
      gender: "Female",
      status: "Active",
      subjectsCount: 9,
      relationship: "Legal Guardian",
    },
  ],
};

const NAV_ITEMS = [
  { id: "summary", label: "Summary", icon: LayoutGrid },
  { id: "personal", label: "Personal Details", icon: User },
  { id: "students", label: "Linked Students", icon: Users },
  { id: "exams", label: "Exam Reports", icon: FileText },
];

export default function Dashboard({
  parent = SAMPLE_PARENT,
  onSaveParent,
  onNavigate,
  onViewStudent,
}) {
  const [profile, setProfile] = useState(parent);
  const [activeNav, setActiveNav] = useState("summary");

  // Inline edit state for Contact & Address
  const [isEditingContact, setIsEditingContact] = useState(false);
  const [contactDraft, setContactDraft] = useState({
    phone: parent.phone || "",
    email: parent.email || "",
    district: parent.district || "",
    villageOrStreet: parent.villageOrStreet || "",
    address: parent.address || "",
  });

  // Inline edit state for Linked Student relationships
  const [isEditingLinks, setIsEditingLinks] = useState(false);
  const [linksDraft, setLinksDraft] = useState(
    (parent.linkedStudents || []).map((s) => ({ ...s }))
  );

  useEffect(() => {
    setProfile(parent);
    setContactDraft({
      phone: parent.phone || "",
      email: parent.email || "",
      district: parent.district || "",
      villageOrStreet: parent.villageOrStreet || "",
      address: parent.address || "",
    });
    setLinksDraft((parent.linkedStudents || []).map((s) => ({ ...s })));
  }, [parent]);

  const fullName = `${profile.name} ${profile.surname}`;
  const linkedStudents = profile.linkedStudents || [];
  const totalLinked = linkedStudents.length;

  const commitUpdate = (updated) => {
    setProfile(updated);
    if (onSaveParent) {
      onSaveParent(updated);
    }
  };

  const handleSaveContact = () => {
    commitUpdate({
      ...profile,
      phone: contactDraft.phone.trim(),
      email: contactDraft.email.trim(),
      district: contactDraft.district.trim(),
      villageOrStreet: contactDraft.villageOrStreet.trim(),
      address: contactDraft.address.trim(),
    });
    setIsEditingContact(false);
  };

  const handleRelationshipChange = (studentId, newRelationship) => {
    setLinksDraft((prev) =>
      prev.map((student) =>
        student.id === studentId
          ? { ...student, relationship: newRelationship }
          : student
      )
    );
  };

  const handleSaveLinks = () => {
    commitUpdate({
      ...profile,
      linkedStudents: linksDraft,
    });
    setIsEditingLinks(false);
  };

  const handleNavClick = (id) => {
    setActiveNav(id);
    if (onNavigate) onNavigate(id);
  };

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
                <User className="w-12 h-12 text-blue-200" />
              )}
            </div>

            <h1 className="text-lg font-bold tracking-tight text-white">
              {fullName}
            </h1>
            <p className="text-xs text-blue-200 mt-1">
              Guardian ID · {profile.id}
            </p>

            <span className="mt-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-yellow-700 text-white">
              <ShieldCheck className="w-3 h-3" />
              {profile.status} Guardian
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

          <div className="p-4 border-t border-blue-900 text-[11px] text-blue-300 text-center">
            Registered {profile.registeredDate}
          </div>
        </aside>

        {/* Main Content Grid */}
        <main className="flex-1 bg-slate-50 p-5 sm:p-6">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            {/* Center Column: Parent Information + Contact & Address */}
            <div className="xl:col-span-7 space-y-5">
              {/* Card 1: Parent / Guardian Information */}
              <section className="bg-white border border-slate-200 rounded-md p-6">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                  <div>
                    <h2 className="text-base font-bold text-blue-950">
                      Parent / Guardian Information
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Guardian ID:{" "}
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
                      Account Status
                    </dt>
                    <dd className="col-span-2 font-semibold text-blue-800">
                      {profile.status}
                    </dd>
                  </div>
                  <div className="grid grid-cols-3 py-2.5">
                    <dt className="text-xs font-semibold text-slate-500">
                      Registered Date
                    </dt>
                    <dd className="col-span-2 text-slate-800">
                      {profile.registeredDate}
                    </dd>
                  </div>
                </dl>
              </section>

              {/* Card 2: Contact & Address (Editable) */}
              <section className="bg-white border border-slate-200 rounded-md p-6">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                  <div>
                    <h2 className="text-base font-bold text-blue-950">
                      Contact & Address Details
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Primary communication and residential details
                    </p>
                  </div>

                  {!isEditingContact ? (
                    <button
                      type="button"
                      onClick={() => {
                        setContactDraft({
                          phone: profile.phone || "",
                          email: profile.email || "",
                          district: profile.district || "",
                          villageOrStreet: profile.villageOrStreet || "",
                          address: profile.address || "",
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
                        District
                      </dt>
                      <dd className="col-span-2 text-slate-800">
                        {profile.district}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 py-2.5">
                      <dt className="text-xs font-semibold text-slate-500">
                        Village / Street
                      </dt>
                      <dd className="col-span-2 text-slate-800 inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-yellow-700" />
                        {profile.villageOrStreet}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 py-2.5">
                      <dt className="text-xs font-semibold text-slate-500">
                        Postal Address
                      </dt>
                      <dd className="col-span-2 text-slate-800">
                        {profile.address}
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
                        District
                      </label>
                      <input
                        type="text"
                        value={contactDraft.district}
                        onChange={(e) =>
                          setContactDraft((p) => ({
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
                        value={contactDraft.villageOrStreet}
                        onChange={(e) =>
                          setContactDraft((p) => ({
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
                        value={contactDraft.address}
                        onChange={(e) =>
                          setContactDraft((p) => ({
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

            {/* Right Column: Household Summary + Linked Student(s) with Relationship */}
            <div className="xl:col-span-5 space-y-5">
              {/* Card 3: Household Summary */}
              <section className="bg-white border border-slate-200 rounded-md p-6">
                <h2 className="text-base font-bold text-blue-950 mb-4">
                  Household Summary
                </h2>

                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-blue-950 text-white flex items-center justify-center shrink-0">
                    <span className="text-xl font-bold">{totalLinked}</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-blue-950">
                      {totalLinked}{" "}
                      {totalLinked === 1 ? "Linked Student" : "Linked Students"}
                    </p>
                    <p className="text-xs font-semibold text-yellow-700 mt-0.5">
                      Verified Relationships Attached
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Each linked student displays the exact relationship on file.
                    </p>
                  </div>
                </div>
              </section>

              {/* Card 4: Linked Student(s) & Attached Relationship */}
              <section className="bg-white border border-slate-200 rounded-md p-6">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                  <div>
                    <h2 className="text-base font-bold text-blue-950">
                      Linked Student{totalLinked === 1 ? "" : "s"}
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Enrolled wards and attached relationship
                    </p>
                  </div>

                  {!isEditingLinks ? (
                    <button
                      type="button"
                      onClick={() => {
                        setLinksDraft(linkedStudents.map((s) => ({ ...s })));
                        setIsEditingLinks(true);
                      }}
                      className="text-xs font-semibold text-blue-900 hover:underline"
                    >
                      Edit
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setIsEditingLinks(false)}
                        className="text-xs text-slate-600 hover:underline"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleSaveLinks}
                        className="px-2.5 py-1 rounded-md bg-blue-900 text-xs font-semibold text-white hover:bg-blue-950"
                      >
                        Save
                      </button>
                    </div>
                  )}
                </div>

                {!isEditingLinks ? (
                  <div className="divide-y divide-slate-100">
                    {linkedStudents.map((student) => (
                      <div
                        key={student.id}
                        className="py-3.5 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0 mt-0.5">
                            <GraduationCap className="w-5 h-5 text-blue-900" />
                          </div>
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="text-sm font-semibold text-blue-950 truncate">
                                {student.name} {student.surname}
                              </p>
                              <span className="inline-flex items-center px-2 py-0.5 rounded-sm text-[11px] font-semibold text-yellow-700 border border-yellow-700/40 bg-white">
                                {student.relationship}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500">
                              {student.className} · {student.id}
                            </p>
                            <p className="text-[11px] text-slate-600">
                              {student.subjectsCount} subjects · {student.status}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onViewStudent && onViewStudent(student)}
                          className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-300 text-xs font-semibold text-blue-900 hover:border-blue-900 hover:bg-slate-50 transition-colors"
                        >
                          View
                          <ExternalLink className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {linksDraft.map((student) => (
                      <div
                        key={student.id}
                        className="p-3 rounded-md border border-slate-200 bg-slate-50/70 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <p className="text-sm font-semibold text-blue-950">
                              {student.name} {student.surname}
                            </p>
                            <p className="text-xs text-slate-500">
                              {student.className} · {student.id}
                            </p>
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                            Attached Relationship
                          </label>
                          <select
                            value={student.relationship}
                            onChange={(e) =>
                              handleRelationshipChange(
                                student.id,
                                e.target.value
                              )
                            }
                            className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-blue-950 focus:outline-none focus:border-blue-900"
                          >
                            {RELATIONSHIP_OPTIONS.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ))}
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