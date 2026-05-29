import axios from "axios";
import React, { useState } from "react";

const CreateAssignment = () => {

  const teacher = JSON.parse(
    localStorage.getItem("user")
  );

  const [title, setTitle] = useState("");

  const [description, setDescription] =
    useState("");

  const [dueDate, setDueDate] =
    useState("");


// SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/api/assignments",
        {
          title,
          description,
          dueDate,

          department: teacher.department,

          academicYear:
            teacher.academicYear,

          subject: teacher.subject,

          teacherId: teacher._id,

          teacherName: teacher.name,
        }
      );

      alert("Assignment Created");

      setTitle("");
      setDescription("");
      setDueDate("");

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-10">

      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-2xl">

        <h2 className="text-3xl font-bold mb-6">
          Create Assignment
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <input
            type="text"
            placeholder="Assignment Title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            className="w-full border p-3 rounded-lg"
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            className="w-full border p-3 rounded-lg h-40"
          />

          <input
            type="date"
            value={dueDate}
            onChange={(e) =>
              setDueDate(e.target.value)
            }
            className="w-full border p-3 rounded-lg"
          />

          <button className="bg-black text-white px-8 py-3 rounded-lg">
            Create Assignment
          </button>

        </form>
      </div>
    </div>
  );
};

export default CreateAssignment;