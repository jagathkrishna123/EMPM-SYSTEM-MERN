

import axios from "axios";
import React, { useEffect, useState } from "react";

const AllTeachers = () => {
  const [teachers, setTeachers] = useState([]);

  const [departments, setDepartments] = useState([]);

  const [filteredSubjects, setFilteredSubjects] = useState([]);

  const [editingTeacher, setEditingTeacher] = useState(null);

  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    profileImage: null,
    name: "",
    email: "",
    password: "",
    department: "",
    academicYear: "",
    subject: "",
  });


// FETCH TEACHERS
  const fetchTeachers = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/teachers"
      );

      setTeachers(response.data.teachers);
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
    fetchTeachers();
    fetchDepartments();
  }, []);


// FILTER SUBJECTS
  useEffect(() => {
    const matchedDepartment = departments.find(
      (dep) =>
        dep.departmentName === formData.department &&
        dep.academicYear === Number(formData.academicYear)
    );

    if (matchedDepartment) {
      setFilteredSubjects(matchedDepartment.subjects);
    } else {
      setFilteredSubjects([]);
    }
  }, [
    formData.department,
    formData.academicYear,
    departments,
  ]);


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
        `http://localhost:5000/api/teachers/${id}`
      );

      fetchTeachers();
    } catch (error) {
      console.log(error);
    }
  };


// OPEN EDIT
  const openEditModal = (teacher) => {
    setEditingTeacher(teacher);
setShowModal(true);
    setFormData({
      profileImage: null,
      name: teacher.name,
      email: teacher.email,
      password: "",
      department: teacher.department,
      academicYear: teacher.academicYear,
      subject: teacher.subject,
    });

    
  };


// UPDATE
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      if (formData.profileImage) {
        data.append("profileImage", formData.profileImage );
      }

      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("password", formData.password);
      data.append("department", formData.department);
      data.append("academicYear",formData.academicYear);
      data.append("subject", formData.subject);

      await axios.put(
        `http://localhost:5000/api/teachers/${editingTeacher._id}`,
        data
      );

      fetchTeachers();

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
            All Teachers
          </h2>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-gray-50">

              <tr>

                <th className="text-left p-4">
                  Image
                </th>

                <th className="text-left p-4">
                  Name
                </th>

                <th className="text-left p-4">
                  Email
                </th>

                <th className="text-left p-4">
                  Department
                </th>

                <th className="text-left p-4">
                  Year
                </th>

                <th className="text-left p-4">
                  Subject
                </th>

                <th className="text-left p-4">
                  Actions
                </th>

              </tr>
            </thead>

            <tbody>

              {teachers.map((teacher) => (
                <tr
                  key={teacher._id}
                  className="border-t"
                >

                  <td className="p-4">

                    <img
                      src={`http://localhost:5000/uploads/${teacher.profileImage}`}
                      alt=""
                      className="w-14 h-14 rounded-full object-cover"
                    />

                  </td>

                  <td className="p-4 font-medium">
                    {teacher.name}
                  </td>

                  <td className="p-4">
                    {teacher.email}
                  </td>

                  <td className="p-4">
                    {teacher.department}
                  </td>

                  <td className="p-4">
                    Year {teacher.academicYear}
                  </td>

                  <td className="p-4">
                    {teacher.subject}
                  </td>

                  <td className="p-4">

                    <div className="flex gap-3">

                      <button
                        onClick={() =>
                          openEditModal(teacher)
                        }
                        className="bg-yellow-400 px-4 py-2 rounded-lg"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          handleDelete(teacher._id)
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
                Edit Teacher
              </h2>

              <button
                onClick={() => setShowModal(false)}
                className="text-2xl"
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

              {/* SUBJECT */}

              <select
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
              >

                <option value="">
                  Select Subject
                </option>

                {filteredSubjects.map(
                  (subject, index) => (
                    <option
                      key={index}
                      value={subject}
                    >
                      {subject}
                    </option>
                  )
                )}

              </select>

              <button className="w-full bg-black text-white py-3 rounded-lg">
                Update Teacher
              </button>

            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllTeachers;