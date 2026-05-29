import axios from "axios";
import React, { useEffect, useState } from "react";

const AddStudent = () => {
  const [departments, setDepartments] = useState([]);

  const [students, setStudents] = useState([]);

  const [formData, setFormData] = useState({
    profileImage: null,
    name: "",
    email: "",
    password: "",
    rollNumber: "",
    department: "",
    academicYear: "",
  });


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

  useEffect(() => {
    fetchDepartments();
    fetchStudents();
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


// SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      data.append("profileImage", formData.profileImage );

      data.append("name", formData.name);

      data.append("email", formData.email);

      data.append("password", formData.password);

      data.append( "rollNumber", formData.rollNumber );

      data.append( "department", formData.department
      );

      data.append("academicYear", formData.academicYear);

      await axios.post("http://localhost:5000/api/students", data );

      fetchStudents();

      setFormData({
        profileImage: null,
        name: "",
        email: "",
        password: "",
        rollNumber: "",
        department: "",
        academicYear: "",
      });

    } catch (error) {
      console.log(error);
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

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* FORM */}

        <div className="bg-white p-6 rounded-2xl shadow-md">

          <h2 className="text-2xl font-bold mb-6">
            Add Student
          </h2>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* IMAGE */}

            <div>

              <label className="block mb-2 font-medium">
                Profile Image
              </label>

              <input
                type="file"
                name="profileImage"
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
              />

            </div>

            {/* NAME */}

            <div>

              <label className="block mb-2 font-medium">
                Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter student name"
                className="w-full border p-3 rounded-lg"
              />

            </div>

            {/* EMAIL */}

            <div>

              <label className="block mb-2 font-medium">
                Email
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
                className="w-full border p-3 rounded-lg"
              />

            </div>

            {/* PASSWORD */}

            <div>

              <label className="block mb-2 font-medium">
                Password
              </label>

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                className="w-full border p-3 rounded-lg"
              />

            </div>

            {/* ROLL NUMBER */}

            <div>

              <label className="block mb-2 font-medium">
                Roll Number
              </label>

              <input
                type="text"
                name="rollNumber"
                value={formData.rollNumber}
                onChange={handleChange}
                placeholder="Enter roll number"
                className="w-full border p-3 rounded-lg"
              />

            </div>

            {/* DEPARTMENT */}

            <div>

              <label className="block mb-2 font-medium">
                Department
              </label>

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

            </div>

            {/* YEAR */}

            <div>

              <label className="block mb-2 font-medium">
                Academic Year
              </label>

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

            </div>

            <button className="w-full bg-black text-white py-3 rounded-lg">
              Add Student
            </button>

          </form>
        </div>

        {/* STUDENT LIST */}

        <div className="space-y-5">

          {students.map((student) => (
            <div
              key={student._id}
              className="bg-white p-5 rounded-2xl shadow-md"
            >

              <div className="flex justify-between items-center">

                <div className="flex items-center gap-4">

                  <img
                    src={`http://localhost:5000/uploads/${student.profileImage}`}
                    alt=""
                    className="w-16 h-16 rounded-full object-cover"
                  />

                  <div>

                    <h2 className="text-lg font-bold">
                      {student.name}
                    </h2>

                    <p className="text-gray-500">
                      {student.email}
                    </p>

                    <p className="text-sm text-gray-500">
                      Roll No: {student.rollNumber}
                    </p>

                    <p className="text-sm text-blue-600 mt-1">
                      {student.department} | Year{" "}
                      {student.academicYear}
                    </p>

                  </div>
                </div>

                <button
                  onClick={() =>
                    handleDelete(student._id)
                  }
                  className="bg-red-500 text-white px-4 py-2 rounded-lg"
                >
                  Delete
                </button>

              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default AddStudent;