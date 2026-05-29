// import axios from "axios";
// import React, {
//   useEffect,
//   useState,
// } from "react";

// import { useParams } from "react-router-dom";

// const SubjectAssignments = () => {

//   const { subject } = useParams();

//   const student = JSON.parse(
//     localStorage.getItem("user")
//   );

//   const [assignments, setAssignments] =
//     useState([]);

//   const [answers, setAnswers] = useState(
//     {}
//   );


// // FETCH ASSIGNMENTS
//   const fetchAssignments = async () => {
//     try {

//       const response = await axios.get(
//         `http://localhost:5000/api/assignments/student`,
//         {
//           params: {
//             department:
//               student.department,

//             academicYear:
//               student.academicYear,

//             subject,
//           },
//         }
//       );

//       setAssignments(
//         response.data.assignments
//       );

//     } catch (error) {
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     fetchAssignments();
//   }, []);


// // SUBMIT ANSWER
//   const submitAnswer = async (
//     assignmentId
//   ) => {
//     try {

//       await axios.post(
//         "http://localhost:5000/api/submissions",
//         {
//           assignmentId,

//           studentId: student._id,

//           studentName: student.name,

//           answer: answers[assignmentId],
//         }
//       );

//       alert("Submitted");

//     } catch (error) {
//       console.log(error);
//     }
//   };

//   return (
//     <div className="p-10">

//       <h2 className="text-3xl font-bold mb-8">
//         {subject}
//       </h2>

//       <div className="space-y-6">

//         {assignments.map((assignment) => (
//           <div
//             key={assignment._id}
//             className="bg-white p-6 rounded-2xl shadow-lg"
//           >

//             <h2 className="text-2xl font-bold">
//               {assignment.title}
//             </h2>

//             <p className="mt-4 text-gray-600">
//               {assignment.description}
//             </p>

//             <p className="mt-2 text-sm text-red-500">
//               Due: {assignment.dueDate}
//             </p>

//             <textarea
//               placeholder="Write your answer..."
//               onChange={(e) =>
//                 setAnswers({
//                   ...answers,
//                   [assignment._id]:
//                     e.target.value,
//                 })
//               }
//               className="w-full border p-3 rounded-lg mt-5 h-40"
//             />

//             <button
//               onClick={() =>
//                 submitAnswer(
//                   assignment._id
//                 )
//               }
//               className="mt-4 bg-black text-white px-6 py-3 rounded-lg"
//             >
//               Submit
//             </button>

//           </div>
//         ))}

//       </div>
//     </div>
//   );
// };

// export default SubjectAssignments;



import axios from "axios";

import React, {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  ClipboardList,
  CalendarDays,
  ArrowRight,
} from "lucide-react";

const SubjectAssignments = () => {

  const navigate = useNavigate();

  const { subject } = useParams();

  const student = JSON.parse(
    localStorage.getItem("user")
  );

  const [assignments, setAssignments] =
    useState([]);


// FETCH ASSIGNMENTS
  const fetchAssignments = async () => {
    try {

      const response = await axios.get(
        `http://localhost:5000/api/assignments/student`,
        {
          params: {
            department:
              student.department,

            academicYear:
              student.academicYear,

            subject,
          },
        }
      );

      setAssignments(
        response.data.assignments
      );

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAssignments();
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] p-8">

      {/* HEADER */}

      <div className="bg-gradient-to-r from-indigo-600 to-blue-500 rounded-3xl p-10 text-white shadow-xl">

        <div className="flex items-center justify-between flex-wrap gap-5">

          <div>

            <p className="uppercase tracking-[4px] text-sm text-indigo-100 mb-3">
              Subject Workspace
            </p>

            <h1 className="text-4xl font-bold">
              {subject}
            </h1>

            <p className="mt-4 text-indigo-100 text-lg">
              View all assignments and
              classroom activities.
            </p>

          </div>

          <div className="h-24 w-24 rounded-3xl bg-white/10 flex items-center justify-center">

            <ClipboardList size={50} />

          </div>

        </div>
      </div>

      {/* ASSIGNMENTS */}

      <div className="mt-10 space-y-8">

        {assignments.map((assignment) => (
          <div
            key={assignment._id}
            className="bg-white rounded-3xl shadow-lg p-8 border border-slate-100"
          >

            <div className="flex justify-between items-start flex-wrap gap-5">

              <div>

                <h2 className="text-3xl font-bold text-slate-800">
                  {assignment.title}
                </h2>

                <p className="mt-4 text-slate-600 leading-relaxed">
                  {assignment.description}
                </p>

              </div>

              <div className="h-16 w-16 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center">

                <ClipboardList size={28} />

              </div>

            </div>

            {/* INFO */}

            <div className="mt-8 flex flex-wrap gap-4">

              <div className="flex items-center gap-2 bg-red-50 text-red-500 px-5 py-3 rounded-xl text-sm font-medium">

                <CalendarDays size={18} />

                Due: {assignment.dueDate}

              </div>

              <div className="bg-indigo-50 text-indigo-600 px-5 py-3 rounded-xl text-sm font-medium">
                Teacher:{" "}
                {assignment.teacherName}
              </div>

            </div>

            {/* BUTTON */}

            <button
              onClick={() =>
                navigate(
                  `/student/submit/${assignment._id}`
                )
              }
              className="mt-8 flex items-center gap-3 bg-indigo-600 text-white px-7 py-4 rounded-2xl hover:bg-indigo-700 transition"
            >

              Open Assignment

              <ArrowRight size={20} />

            </button>

          </div>
        ))}

      </div>
    </div>
  );
};

export default SubjectAssignments;