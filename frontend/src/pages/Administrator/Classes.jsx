
import { useContext } from "react";
import { AdminContext } from "../../context/AdminContext";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Classes = () => {
  const { 
    adminToken,
    getAllClasses,
        classes,
        setClasses,
        removeEntry
  } = useContext(AdminContext);

  const navigate = useNavigate()

  useEffect(() => {
    getAllClasses()
  }, [adminToken])

  // Temporary sample data

  return (
    <div className="m-5">
      <div className="w-full max-w-6xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-lg font-medium">All Classes</p>

          <button onClick={() => navigate('/classes/add-class')} className="text-sm font-medium px-4 py-2 rounded bg-[#5F6FFF] text-white hover:bg-blue-900 transition-all">
            Add Class
          </button>
        </div>

        {/* Table Container */}
        <div className="bg-white border rounded-lg text-sm max-h-[80vh] min-h-[60vh] overflow-hidden">

          {/* Scrollable Table */}
          <div className="overflow-x-auto max-h-[80vh]">
            <div className="min-w-[750px]">

              {/* Table Header */}
              <div className="grid grid-cols-[0.5fr_2fr_1.2fr_2.5fr_1fr] items-center py-4 px-6 border-b bg-gray-50 font-medium text-gray-600 sticky top-0">
                <p>#</p>
                <p>Class</p>
                <p>No. Of Students</p>
                <p>Subjects</p>
                <p className="text-center">Actions</p>
              </div>

              {/* Table Rows */}
              {classes.map((item, index) => (
                <div
                  key={index}
                  className="grid grid-cols-[0.5fr_2fr_1.2fr_2.5fr_1fr] items-center py-4 px-6 border-b text-gray-500 hover:bg-gray-50 transition-all"
                >
                  {/* Number */}
                  <p>{index + 1}</p>

                  {/* Class Name */}
                  <p className="font-medium text-gray-700">
                    {item.className}
                  </p>

                  {/* Number of Students */}
                  <p>{item.students}</p>

                  {/* Subjects */}
                  <div className="flex flex-wrap gap-1.5 pr-4">
                    {item.subjects.map((subject, i) => (
                      <span
                        key={i}
                        className="bg-blue-50 text-blue-600 px-2 py-1 rounded text-xs"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex justify-center gap-3">
                    {/* <button
                      className="text-blue-500 hover:text-blue-700 font-medium"
                      title="Edit Class"
                    >
                      Edit
                    </button> */}

                    <button
                      onClick={() => removeEntry(item._id, 'class')}
                      className="text-red-400 hover:text-red-600 font-medium"
                      title="Delete Class"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}

              {/* Empty State */}
              {classes.length === 0 && (
                <div className="flex items-center justify-center py-16 text-gray-400">
                  No classes available.
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Classes;



  // const classesData = [
  //   {
  //     id: 1,
  //     name: "Form 1",
  //     students: 77,
  //     subjects: ["Mathematics", "English", "Biology"],
  //   },
  //   {
  //     id: 2,
  //     name: "Form 2",
  //     students: 65,
  //     subjects: ["Mathematics", "English", "Physics"],
  //   },
  //   {
  //     id: 3,
  //     name: "Form 3",
  //     students: 82,
  //     subjects: ["Chemistry", "Biology", "Geography"],
  //   },
  // ];
