import axios from "axios";
import React, {
  useEffect,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

import {
  ClipboardList,
  Eye,
  Trash2,
  CalendarDays,
} from "lucide-react";

const TeacherAssignments = () => {

  const navigate = useNavigate();

  const teacher = JSON.parse(
    localStorage.getItem("user")
  );

  const [assignments, setAssignments] =
    useState([]);


// FETCH ASSIGNMENTS
  const fetchAssignments = async () => {
    try {

      const response = await axios.get(
        "http://localhost:5000/api/assignments"
      );

      // FILTER ONLY CURRENT TEACHER
      const filteredAssignments =
        response.data.assignments.filter(
          (assignment) =>
            assignment.teacherId ===
            teacher._id
        );

      setAssignments(filteredAssignments);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAssignments();
  }, []);


// DELETE
  const handleDelete = async (id) => {
    try {

      await axios.delete(
        `http://localhost:5000/api/assignments/${id}`
      );

      fetchAssignments();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] p-8">

      {/* HEADER */}

      <div className="bg-gradient-to-r from-indigo-600 to-blue-500 rounded-3xl p-10 text-white shadow-xl">

        <div className="flex items-center justify-between flex-wrap gap-5">

          <div>

            <p className="uppercase tracking-[4px] text-sm text-indigo-100 mb-3">
              Teacher Workspace
            </p>

            <h1 className="text-4xl font-bold">
              My Assignments
            </h1>

          </div>

          <div className="h-24 w-24 rounded-3xl bg-white/10 flex items-center justify-center">

            <ClipboardList size={50} />

          </div>

        </div>
      </div>

      {/* ASSIGNMENTS */}

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">

        {assignments.map((assignment) => (
          <div
            key={assignment._id}
            className="bg-white rounded-3xl shadow-lg p-8 border border-slate-100"
          >

            <div className="flex justify-between items-start">

              <div>

                <h2 className="text-2xl font-bold text-slate-800">
                  {assignment.title}
                </h2>

                <p className="text-slate-500 mt-3 leading-relaxed">
                  {assignment.description}
                </p>

              </div>

              <div className="h-14 w-14 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center">

                <ClipboardList size={26} />

              </div>

            </div>

            {/* INFO */}

            <div className="mt-8 space-y-3">

              <div className="flex items-center gap-3 text-slate-600">

                <CalendarDays size={18} />

                <p>
                  Due Date:{" "}
                  {assignment.dueDate}
                </p>

              </div>

              <p className="text-sm text-indigo-600 font-medium">
                {assignment.department} |
                Year{" "}
                {assignment.academicYear} |
                {assignment.subject}
              </p>

            </div>

            {/* BUTTONS */}

            <div className="flex gap-4 mt-8">

              <button
                onClick={() =>
                  navigate(
                    `/teacher/submissions/${assignment._id}`
                  )
                }
                className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-3 rounded-xl hover:bg-indigo-700 transition"
              >

                <Eye size={18} />

                View Submissions

              </button>

              <button
                onClick={() =>
                  handleDelete(
                    assignment._id
                  )
                }
                className="flex items-center gap-2 bg-red-500 text-white px-5 py-3 rounded-xl hover:bg-red-600 transition"
              >

                <Trash2 size={18} />

                Delete

              </button>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
};

export default TeacherAssignments;