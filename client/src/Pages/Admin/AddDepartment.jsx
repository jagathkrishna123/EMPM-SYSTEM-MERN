import axios from "axios";
import React, { useContext, useState } from "react";
import { DepartmentContext } from "../../context/DepartmentContext";

const AddDepartment = () => {
  const {
    departments,
    fetchDepartments,
    editingId,
    setEditingId,
  } = useContext(DepartmentContext);

  const [departmentName, setDepartmentName] = useState("");
  const [academicYear, setAcademicYear] = useState("");
  const [subjectInput, setSubjectInput] = useState("");
  const [subjects, setSubjects] = useState([]);

  const addSubject = () => {
    if (!subjectInput.trim()) return;

    setSubjects([...subjects, subjectInput]);

    setSubjectInput("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      departmentName,
      academicYear,
      subjects,
    };

    try {
      if (editingId) {
        await axios.put(
          `http://localhost:5000/api/departments/${editingId}`,
          data
        );

        setEditingId(null);
      } else {
        await axios.post(
          "http://localhost:5000/api/departments",
          data
        );
      }

      fetchDepartments();

      setDepartmentName("");
      setAcademicYear("");
      setSubjects([]);
      setSubjectInput("");
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/departments/${id}`
      );

      fetchDepartments();
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (department) => {
    setDepartmentName(department.departmentName);

    setAcademicYear(department.academicYear);

    setSubjects(department.subjects);

    setEditingId(department._id);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* LEFT FORM */}

        <div className="bg-white p-6 rounded-xl shadow-md">

          <h2 className="text-2xl font-bold mb-6">
            {editingId ? "Edit Department" : "Add Department"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="block mb-2 font-medium">
                Department Name
              </label>

              <input
                type="text"
                placeholder="Enter department name"
                value={departmentName}
                onChange={(e) =>
                  setDepartmentName(e.target.value)
                }
                className="w-full border p-3 rounded-lg outline-none"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Academic Year
              </label>

              <select
                value={academicYear}
                onChange={(e) =>
                  setAcademicYear(e.target.value)
                }
                className="w-full border p-3 rounded-lg outline-none"
              >
                <option value="">Select Year</option>

                <option value="1">Year 1</option>
                <option value="2">Year 2</option>
                <option value="3">Year 3</option>
                <option value="4">Year 4</option>
              </select>
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Add Subjects
              </label>

              <div className="flex gap-3">

                <input
                  type="text"
                  placeholder="Enter subject"
                  value={subjectInput}
                  onChange={(e) =>
                    setSubjectInput(e.target.value)
                  }
                  className="w-full border p-3 rounded-lg outline-none"
                />

                <button
                  type="button"
                  onClick={addSubject}
                  className="bg-blue-500 text-white px-5 rounded-lg"
                >
                  Add
                </button>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">

                {subjects.map((subject, index) => (
                  <div
                    key={index}
                    className="bg-gray-200 px-3 py-1 rounded-full"
                  >
                    {subject}
                  </div>
                ))}
              </div>
            </div>

            <button className="w-full bg-black text-white py-3 rounded-lg">
              {editingId ? "Update Department" : "Add Department"}
            </button>

          </form>
        </div>

        {/* RIGHT SIDE */}

        <div className="space-y-5">

          {departments.map((department) => (
            <div
              key={department._id}
              className="bg-white p-5 rounded-xl shadow-md"
            >
              <div className="flex justify-between items-start">

                <div>

                  <h2 className="text-xl font-bold">
                    {department.departmentName}
                  </h2>

                  <p className="text-gray-500 mt-1">
                    Year {department.academicYear}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4">

                    {department.subjects.map((subject, index) => (
                      <span
                        key={index}
                        className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                      >
                        {subject}
                      </span>
                    ))}

                  </div>
                </div>

                <div className="flex gap-3">

                  <button
                    onClick={() => handleEdit(department)}
                    className="bg-yellow-400 px-4 py-2 rounded-lg"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      handleDelete(department._id)
                    }
                    className="bg-red-500 text-white px-4 py-2 rounded-lg"
                  >
                    Delete
                  </button>

                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default AddDepartment;