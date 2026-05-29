

import React from "react";

const TeacherDashboard = () => {

  const teacher = JSON.parse(
    localStorage.getItem("user")
  );

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-4">
        Teacher Dashboard
      </h1>

      <div className="bg-white shadow-md rounded-2xl p-6 max-w-md">

        <h2 className="text-2xl font-bold mb-2">
          {teacher?.name}
        </h2>

        <p className="text-gray-600">
          {teacher?.email}
        </p>

      </div>
    </div>
  );
};

export default TeacherDashboard;