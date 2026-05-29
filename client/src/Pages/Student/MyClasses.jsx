// import axios from "axios";
// import React, {
//   useEffect,
//   useState,
// } from "react";

// import { useNavigate } from "react-router-dom";

// const MyClasses = () => {

//   const navigate = useNavigate();

//   const student = JSON.parse(
//     localStorage.getItem("user")
//   );

//   const [subjects, setSubjects] = useState([]);


// // FETCH SUBJECTS
//   const fetchSubjects = async () => {
//     try {

//       const response = await axios.get(
//         "http://localhost:5000/api/departments"
//       );

//       // FIND MATCHING DEPARTMENT + YEAR
//       const matchedDepartment =
//         response.data.departments.find(
//           (dep) =>
//             dep.departmentName ===
//               student.department &&
//             dep.academicYear ===
//               student.academicYear
//         );

//       if (matchedDepartment) {
//         setSubjects(
//           matchedDepartment.subjects
//         );
//       }

//     } catch (error) {
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     fetchSubjects();
//   }, []);

//   return (
//     <div className="p-10">

//       <h1 className="text-3xl font-bold mb-8">
//         My Classes
//       </h1>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

//         {subjects.map((subject, index) => (
//           <div
//             key={index}
//             onClick={() =>
//               navigate(
//                 `/student/subject/${subject}`
//               )
//             }
//             className="bg-white p-8 rounded-2xl shadow-lg cursor-pointer hover:scale-105 transition"
//           >

//             <h2 className="text-2xl font-bold">
//               {subject}
//             </h2>

//           </div>
//         ))}

//       </div>
//     </div>
//   );
// };

// export default MyClasses;



import axios from "axios";
import React, {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  BookOpen,
  GraduationCap,
} from "lucide-react";

const MyClasses = () => {

  const navigate = useNavigate();

  const student = JSON.parse(
    localStorage.getItem("user")
  );

  const [subjects, setSubjects] =
    useState([]);


// FETCH SUBJECTS
  const fetchSubjects = async () => {
    try {

      const response = await axios.get(
        "http://localhost:5000/api/departments"
      );

      const matchedDepartment =
        response.data.departments.find(
          (dep) =>
            dep.departmentName ===
              student.department &&
            dep.academicYear ===
              student.academicYear
        );

      if (matchedDepartment) {
        setSubjects(
          matchedDepartment.subjects
        );
      }

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] p-8">

      {/* TOP SECTION */}

      <div className="bg-gradient-to-r from-indigo-600 to-blue-500 rounded-3xl p-10 text-white shadow-xl">

        <div className="flex items-center justify-between flex-wrap gap-6">

          <div>

            <p className="uppercase tracking-[4px] text-sm text-indigo-100 mb-3">
              Student Learning Portal
            </p>

            <h1 className="text-4xl font-bold mb-4">
              My Classes
            </h1>

            <p className="text-indigo-100 text-lg max-w-2xl leading-relaxed">
              Access all your enrolled
              subjects, assignments,
              learning materials, and
              classroom activities in one
              place.
            </p>

          </div>

          <div className="hidden md:flex items-center justify-center h-32 w-32 rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20">

            <GraduationCap size={60} />

          </div>

        </div>
      </div>

      {/* SUBJECTS */}

      <div className="mt-12">

        <div className="flex items-center justify-between mb-8">

          <div>

            <h2 className="text-3xl font-bold text-slate-800">
              Subjects
            </h2>

            <p className="text-slate-500 mt-2">
              Select a subject to view
              assignments and activities.
            </p>

          </div>

          <div className="bg-white shadow-md rounded-2xl px-6 py-4">

            <p className="text-sm text-slate-500">
              Total Subjects
            </p>

            <h2 className="text-3xl font-bold text-indigo-600">
              {subjects.length}
            </h2>

          </div>

        </div>

        {/* GRID */}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">

          {subjects.map((subject, index) => (
            <div
              key={index}
              onClick={() =>
                navigate(
                  `/student/subject/${subject}`
                )
              }
              className="group relative overflow-hidden bg-white rounded-3xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer border border-slate-100 hover:-translate-y-2"
            >

              {/* TOP ICON */}

              <div className="flex items-center justify-between">

                <div className="h-16 w-16 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">

                  <BookOpen size={30} />

                </div>

                <div className="text-xs font-bold uppercase tracking-widest text-slate-400">
                  Subject
                </div>

              </div>

              {/* SUBJECT NAME */}

              <div className="mt-8">

                <h2 className="text-2xl font-bold text-slate-800 group-hover:text-indigo-600 transition-colors duration-300">
                  {subject}
                </h2>

                <p className="mt-3 text-slate-500 leading-relaxed">
                  View assignments,
                  tasks, submissions, and
                  classroom activities for{" "}
                  {subject}.
                </p>

              </div>

              {/* BUTTON */}

              <div className="mt-8">

                <button className="px-5 py-3 rounded-xl bg-slate-100 text-slate-700 font-medium group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                  Open Subject
                </button>

              </div>

              {/* DECORATION */}

              <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-indigo-50 group-hover:bg-indigo-100 transition-all duration-500"></div>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
};

export default MyClasses;