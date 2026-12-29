
import { useContext } from "react";
import { AdminContext } from "../../context/AdminContext";
import {
  TrendingUp,
  Trophy,
  Users,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Students = () => {
  const { 
    adminToken,
    getAllStudents,
        students,
        setStudents,
        removeEntry

  } = useContext(AdminContext);

  useEffect(() => {
        getAllStudents()
      }, [adminToken])

  const navigate = useNavigate()

  // Temporary sample data

  return (
    <div className="m-5">

      {/* Summary Cards */}
      <div className="flex flex-wrap gap-3">

        <div className="flex items-center gap-3 bg-white p-4 min-w-52 rounded border-2 border-gray-100 cursor-pointer hover:scale-105 transition-all">
          <div className="p-3 bg-blue-50 rounded-lg">
            <TrendingUp size={28} className="text-blue-500" />
          </div>
          <div>
            <p className="text-xl font-semibold text-gray-600">Ray</p>
            <p className="text-gray-400">Avg. Performer</p>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-white p-4 min-w-52 rounded border-2 border-gray-100 cursor-pointer hover:scale-105 transition-all">
          <div className="p-3 bg-yellow-50 rounded-lg">
            <Trophy size={28} className="text-yellow-500" />
          </div>
          <div>
            <p className="text-xl font-semibold text-gray-600">Ray</p>
            <p className="text-gray-400">Best Performer</p>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-white p-4 min-w-52 rounded border-2 border-gray-100 cursor-pointer hover:scale-105 transition-all">
          <div className="p-3 bg-green-50 rounded-lg">
            <Users size={28} className="text-green-500" />
          </div>
          <div>
            <p className="text-xl font-semibold text-gray-600">
              {students.length}
            </p>
            <p className="text-gray-400">Total Students</p>
          </div>
        </div>

      </div>

      {/* Students Table */}
      <div className="w-full max-w-6xl mt-8">
        <div className="flex items-center justify-between mb-4">
          <p className="text-lg font-medium">All Students</p>

          <button onClick={() => navigate('/students/add-student')} className="text-sm font-medium px-4 py-2 rounded bg-[#5F6FFF] text-white hover:bg-blue-900 transition-all">
            Add Student
          </button>
        </div>

        <div className="bg-white border rounded-lg max-h-[80vh] min-h-[60vh] overflow-hidden">

          {/* Scrollable Table */}
          <div className="overflow-x-auto max-h-[80vh]">
            <div className="min-w-[950px]">

              {/* Table Header */}
              <div className="grid grid-cols-[0.4fr_1.2fr_2fr_0.9fr_2fr_1.3fr_1.2fr] items-center py-4 px-6 border-b bg-gray-50 text-sm font-medium text-gray-600 sticky top-0">
                <p>#</p>
                <p>Student #</p>
                <p>Name</p>
                <p>Class</p>
                <p>Parent</p>
                <p>Performance</p>
                <p className="text-center">Actions</p>
              </div>

              {/* Table Rows */}
              {students.map((item, index) => (
                <div
                  key={index}
                  className="grid grid-cols-[0.4fr_1.2fr_2fr_0.9fr_2fr_1.3fr_1.2fr] items-center py-4 px-6 border-b text-sm text-gray-500 hover:bg-gray-50 transition-all"
                >
                  {/* Number */}
                  <p>{index + 1}</p>

                  {/* Student ID */}
                  <p className="font-medium text-gray-600">
                    {item.studentUID}
                  </p>

                  {/* Student Name */}
                  <p className="font-medium text-gray-700">
                    {item.name}
                  </p>

                  {/* Class */}
                  <p>{item.className}</p>

                  {/* Parent */}
                  <p>{item.parent.name}</p>

                  {/* Performance */}
                  <div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        item.performance === "Excellent"
                          ? "bg-green-50 text-green-600"
                          : item.performance === "Good"
                          ? "bg-blue-50 text-blue-600"
                          : "bg-yellow-50 text-yellow-600"
                      }`}
                    >
                      {item.gender}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex justify-center gap-3">
                    {/* <button
                      className="text-blue-500 hover:text-blue-700 font-medium"
                      title="Edit Student"
                    >
                      Edit
                    </button> */}

                    <button
                      className="text-red-400 hover:text-red-600 font-medium"
                      title="Delete Student"
                      onClick={() => removeEntry(item._id, 'student')}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}

              {/* Empty State */}
              {students.length === 0 && (
                <div className="flex items-center justify-center py-16 text-gray-400">
                  No students available.
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Students;



// Temporary sample data
  // const studentsData = [
  //   {
  //     id: 1,
  //     studentId: "STU001",
  //     name: "John Banda",
  //     className: "Form 1",
  //     parent: "Peter Banda",
  //     performance: "Excellent",
  //   },
  //   {
  //     id: 2,
  //     studentId: "STU002",
  //     name: "Mary Phiri",
  //     className: "Form 2",
  //     parent: "Grace Phiri",
  //     performance: "Good",
  //   },
  //   {
  //     id: 3,
  //     studentId: "STU003",
  //     name: "David Chirwa",
  //     className: "Form 3",
  //     parent: "James Chirwa",
  //     performance: "Average",
  //   },
  // ];
