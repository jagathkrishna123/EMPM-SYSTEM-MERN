import axios from "axios";
import React, { useEffect, useState } from "react";

const AllStudents = () => {
  const [students, setStudents] = useState([]);

  const [departments, setDepartments] = useState([]);

  const [showModal, setShowModal] =
    useState(false);

  const [editingStudent, setEditingStudent] =
    useState(null);

  const [formData, setFormData] = useState({
    profileImage: null,
    name: "",
    email: "",
    password: "",
    rollNumber: "",
    department: "",
    academicYear: "",
  });


// FETCH STUDENTS
  const fetchStudents = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/students"
      );

      setStudents(response.data.students);

    } catch (error) {
      console.log(error);
    }
  };


// FETCH DEPARTMENTS
  const fetchDepartments = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/departments"
      );

      setDepartments(response.data.departments);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchStudents();
    fetchDepartments();
  }, []);


// HANDLE CHANGE
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "profileImage") {
      setFormData({
        ...formData,
        profileImage: files[0],
      });

    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };


// DELETE
  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/students/${id}`
      );

      fetchStudents();

    } catch (error) {
      console.log(error);
    }
  };


// OPEN EDIT
  const openEditModal = (student) => {
    setEditingStudent(student);

    setFormData({
      profileImage: null,
      name: student.name,
      email: student.email,
      password: "",
      rollNumber: student.rollNumber,
      department: student.department,
      academicYear: student.academicYear,
    });

    setShowModal(true);
  };


// UPDATE
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      if (formData.profileImage) {
        data.append(
          "profileImage",
          formData.profileImage
        );
      }

      data.append("name", formData.name);

      data.append("email", formData.email);

      data.append("password", formData.password);

      data.append(
        "rollNumber",
        formData.rollNumber
      );

      data.append(
        "department",
        formData.department
      );

      data.append(
        "academicYear",
        formData.academicYear
      );

      await axios.put(
        `http://localhost:5000/api/students/${editingStudent._id}`,
        data
      );

      fetchStudents();

      setShowModal(false);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

        <div className="p-6 border-b">

          <h2 className="text-2xl font-bold">
            All Students
          </h2>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-gray-50">

              <tr>

                <th className="p-4 text-left">
                  Image
                </th>

                <th className="p-4 text-left">
                  Name
                </th>

                <th className="p-4 text-left">
                  Email
                </th>

                <th className="p-4 text-left">
                  Roll No
                </th>

                <th className="p-4 text-left">
                  Department
                </th>

                <th className="p-4 text-left">
                  Year
                </th>

                <th className="p-4 text-left">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {students.map((student) => (
                <tr
                  key={student._id}
                  className="border-t"
                >

                  <td className="p-4">

                    <img
                      src={`http://localhost:5000/uploads/${student.profileImage}`}
                      alt=""
                      className="w-14 h-14 rounded-full object-cover"
                    />

                  </td>

                  <td className="p-4 font-medium">
                    {student.name}
                  </td>

                  <td className="p-4">
                    {student.email}
                  </td>

                  <td className="p-4">
                    {student.rollNumber}
                  </td>

                  <td className="p-4">
                    {student.department}
                  </td>

                  <td className="p-4">
                    Year {student.academicYear}
                  </td>

                  <td className="p-4">

                    <div className="flex gap-3">

                      <button
                        onClick={() =>
                          openEditModal(student)
                        }
                        className="bg-yellow-400 px-4 py-2 rounded-lg"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          handleDelete(student._id)
                        }
                        className="bg-red-500 text-white px-4 py-2 rounded-lg"
                      >
                        Delete
                      </button>

                    </div>

                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>
      </div>

      {/* MODAL */}

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

          <div className="bg-white w-full max-w-2xl rounded-2xl p-8">

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-2xl font-bold">
                Edit Student
              </h2>

              <button
                onClick={() => setShowModal(false)}
                className="text-3xl"
              >
                ×
              </button>

            </div>

            <form
              onSubmit={handleUpdate}
              className="space-y-5"
            >

              <input
                type="file"
                name="profileImage"
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
              />

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Name"
                className="w-full border p-3 rounded-lg"
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className="w-full border p-3 rounded-lg"
              />

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="New Password"
                className="w-full border p-3 rounded-lg"
              />

              <input
                type="text"
                name="rollNumber"
                value={formData.rollNumber}
                onChange={handleChange}
                placeholder="Roll Number"
                className="w-full border p-3 rounded-lg"
              />

              {/* DEPARTMENT */}

              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
              >

                <option value="">
                  Select Department
                </option>

                {[...new Set(
                  departments.map(
                    (dep) => dep.departmentName
                  )
                )].map((dep, index) => (
                  <option key={index} value={dep}>
                    {dep}
                  </option>
                ))}

              </select>

              {/* YEAR */}

              <select
                name="academicYear"
                value={formData.academicYear}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
              >

                <option value="">
                  Select Year
                </option>

                <option value="1">Year 1</option>
                <option value="2">Year 2</option>
                <option value="3">Year 3</option>
                <option value="4">Year 4</option>

              </select>

              <button className="w-full bg-black text-white py-3 rounded-lg">
                Update Student
              </button>

            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllStudents;