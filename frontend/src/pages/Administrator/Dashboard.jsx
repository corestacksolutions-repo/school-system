
import React, { useContext } from "react";
import { AdminContext } from "../../context/AdminContext";
import { assets } from "../../assets/assets_admin/assets";
import {
  Users,
  GraduationCap,
  BookOpen,
  Eye,
  TrendingDown,
  AlertCircle,
} from "lucide-react";

const Dashboard = () => {
  const { 
    adminData, 
    adminToken,
    students,
    teachers,
    classes
  } = useContext(AdminContext);

  // Temporary mock data
  const underperformers = [
    {
      id: "STU001",
      name: "John Banda",
      className: "Form 2",
      parent: "Peter Banda",
      performance: 28,
    },
    {
      id: "STU002",
      name: "Mary Phiri",
      className: "Form 1",
      parent: "Grace Phiri",
      performance: 32,
    },
    {
      id: "STU003",
      name: "David Chirwa",
      className: "Form 3",
      parent: "James Chirwa",
      performance: 35,
    },
    {
      id: "STU004",
      name: "Esther Zulu",
      className: "Form 2",
      parent: "Agnes Zulu",
      performance: 38,
    },
    {
      id: "STU005",
      name: "Brian Moyo",
      className: "Form 1",
      parent: "Charles Moyo",
      performance: 41,
    },
    {
      id: "STU006",
      name: "Ruth Kamanga",
      className: "Form 3",
      parent: "Alice Kamanga",
      performance: 43,
    },
    {
      id: "STU007",
      name: "Michael Phiri",
      className: "Form 2",
      parent: "Daniel Phiri",
      performance: 45,
    },
    {
      id: "STU008",
      name: "Sarah Chirwa",
      className: "Form 1",
      parent: "Mary Chirwa",
      performance: 47,
    },
    {
      id: "STU009",
      name: "Patrick Zulu",
      className: "Form 3",
      parent: "John Zulu",
      performance: 49,
    },
    {
      id: "STU010",
      name: "Linda Banda",
      className: "Form 2",
      parent: "Rose Banda",
      performance: 51,
    },
  ];

  const getPerformanceStyle = (performance) => {
    if (performance < 40) {
      return "bg-red-100 text-red-500";
    }

    if (performance < 50) {
      return "bg-orange-100 text-orange-500";
    }

    return "bg-yellow-100 text-yellow-600";
  };

  const stats = [
    {
      title: "Students",
      value: `${students.length}`,
      icon: Users,
    },
    {
      title: "Teachers",
      value: `${teachers.length}`,
      icon: GraduationCap,
    },
    {
      title: "Classes",
      value: `${classes.length}`,
      icon: BookOpen,
    },
  ];

  return (
    <div className="">

      {/* Dashboard Summary */}
      <div className="flex flex-wrap gap-3">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="flex items-center gap-3 bg-white p-4 min-w-52 rounded border-2 border-gray-100 cursor-pointer hover:scale-105 transition-all"
            >
              <div className="p-3 bg-blue-50 rounded-lg">
                <Icon size={28} className="text-blue-500" />
              </div>

              <div>
                <p className="text-xl font-semibold text-gray-600">
                  {item.value}
                </p>
                <p className="text-gray-400">{item.title}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Top Underperformers */}
      <div className="w-full my-5">
        <p className="mb-3 text-lg font-medium text-blue-950 ">
          Top 10 Underperformers
        </p>

        <div className="bg-white border rounded text-sm max-h-[80vh] min-h-[60vh] overflow-y-auto">

          {/* Table Header */}
          <div className="hidden sm:grid grid-cols-[0.4fr_1.2fr_2fr_0.9fr_2fr_1.3fr_1.2fr] min-w-[950px] items-center py-3 px-6 border-b font-medium text-gray-600">
            <p>#</p>
            <p>Student #</p>
            <p>Name</p>
            <p>Class</p>
            <p>Parent</p>
            <p>Performance</p>
            <p className="text-center">Actions</p>
          </div>

          {/* Table Rows */}
          {underperformers.map((student, index) => (
            <div
              key={student.id}
              className="flex flex-wrap justify-between max-sm:gap-2 sm:grid sm:grid-cols-[0.4fr_1.2fr_2fr_0.9fr_2fr_1.3fr_1.2fr] sm:min-w-[950px] items-center text-gray-500 py-3 px-6 border-b hover:bg-gray-50"
            >
              <p className="max-sm:hidden">{index + 1}</p>

              <p className="max-sm:hidden">{student.id}</p>

              <div className="flex items-center gap-2">
                <p className="font-medium text-gray-600">
                  {student.name}
                </p>
              </div>

              <p>{student.className}</p>

              <p className="max-sm:hidden">{student.parent}</p>

              <div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${getPerformanceStyle(
                    student.performance
                  )}`}
                >
                  {student.performance}%
                </span>
              </div>

              <div className="flex justify-center">
                <button
                  className="text-blue-500 hover:text-blue-700 font-medium"
                  onClick={() => console.log("View student:", student.id)}
                >
                  View
                </button>
              </div>
            </div>
          ))}

          {/* Empty State */}
          {underperformers.length === 0 && (
            <div className="flex items-center justify-center h-40 text-gray-400">
              No students currently require additional academic support.
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
