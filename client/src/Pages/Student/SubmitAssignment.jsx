import axios from "axios";

import React, { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import { ClipboardCheck, Send } from "lucide-react";



const SubmitAssignment = () => {
  const { id } = useParams();

  const student = JSON.parse(localStorage.getItem("user"));

  const [assignment, setAssignment] = useState(null);

  const [answer, setAnswer] = useState("");

  const [submission, setSubmission] =  useState(null);  // showing students submission

  // FETCH ASSIGNMENT
  const fetchAssignment = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/assignments");

      const foundAssignment = response.data.assignments.find(
        (item) => item._id === id,
      );

      setAssignment(foundAssignment);
    } catch (error) {
      console.log(error);
    }
  };




    // FETCH STUDENT SUBMISSION
const fetchSubmission = async () => {
  try {

    const response = await axios.get(
      `http://localhost:5000/api/submissions/student/${id}/${student._id}`
    );

    setSubmission(
      response.data.submission
    );

  } catch (error) {
    console.log(error);
  }
};




  useEffect(() => {
    fetchAssignment();
      fetchAssignment();
  }, []);






  // SUBMIT
  const handleSubmit = async () => {
    try {
      await axios.post("http://localhost:5000/api/submissions", {
        assignmentId: assignment._id,

        studentId: student._id,

        studentName: student.name,

        answer,
      });

      alert("Assignment Submitted");

      fetchSubmission();

      setAnswer("");
    } catch (error) {
      console.log(error);
    }
  };

  if (!assignment) {
    return <div className="p-10">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] p-8">
      <div className="max-w-4xl mx-auto">
        {/* CARD */}

        <div className="bg-white rounded-3xl shadow-xl p-10">
          {/* TOP */}

          <div className="flex justify-between items-start flex-wrap gap-5">
            <div>
              <p className="uppercase tracking-[4px] text-sm text-indigo-500 mb-3">
                Assignment
              </p>

              <h1 className="text-4xl font-bold text-slate-800">
                {assignment.title}
              </h1>
            </div>

            <div className="h-20 w-20 rounded-3xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
              <ClipboardCheck size={40} />
            </div>
          </div>

          {/* INFO */}

          <div className="mt-8">
            <p className="text-slate-600 leading-relaxed text-lg">
              {assignment.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-4">
              <div className="bg-indigo-50 text-indigo-600 px-5 py-3 rounded-xl text-sm font-medium">
                {assignment.subject}
              </div>

              <div className="bg-blue-50 text-blue-600 px-5 py-3 rounded-xl text-sm font-medium">
                Due: {assignment.dueDate}
              </div>
            </div>
          </div>

          {/* ANSWER */}

          <div className="mt-10">
            <h2 className="text-2xl font-bold text-slate-800 mb-5">
              Your Answer
            </h2>

            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Write your assignment answer here..."
              className="w-full border border-slate-200 rounded-2xl p-5 h-64 outline-none focus:border-indigo-500"
            />

            <button
              onClick={handleSubmit}
              className="mt-6 flex items-center gap-3 bg-indigo-600 text-white px-8 py-4 rounded-2xl hover:bg-indigo-700 transition"
            >
              <Send size={20} />
              Submit Assignmentx
            </button>
          </div>


          {submission && (

  <div className="mt-10 bg-slate-50 border border-slate-200 rounded-2xl p-6">

    <h2 className="text-2xl font-bold text-slate-800 mb-6">
      Submission Status
    </h2>

    <div className="space-y-4">

      <div className="flex items-center justify-between">

        <p className="font-medium text-slate-600">
          Status
        </p>

        <span className={`px-4 py-2 rounded-xl text-sm font-medium ${
          submission.status === "Evaluated"
            ? "bg-green-100 text-green-600"
            : "bg-yellow-100 text-yellow-600"
        }`}>
          {submission.status}
        </span>

      </div>

      <div className="flex items-center justify-between">

        <p className="font-medium text-slate-600">
          Marks
        </p>

        <p className="text-2xl font-bold text-indigo-600">
          {submission.marks}
        </p>

      </div>

      <div>

        <p className="font-medium text-slate-600 mb-2">
          Feedback
        </p>

        <div className="bg-white rounded-xl p-4 border border-slate-200 text-slate-700">
          {submission.feedback || "No feedback yet"}
        </div>

      </div>

    </div>

  </div>
)}
{/* jjddddddddddddddddddddxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx */}
        </div>
      </div>
    </div>
  );
};

export default SubmitAssignment;
