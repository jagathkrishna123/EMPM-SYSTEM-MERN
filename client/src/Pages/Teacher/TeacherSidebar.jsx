import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarDays,
  BookOpen,
  GraduationCap,
  CreditCard,
  LogOut,
  UserCheck,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const TeacherSidebar = () => {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/teacher",
      icon: <LayoutDashboard size={20} />,
    },
    {
      name: "Assignments",
      path: "/teacher/create-assignment",
      icon: <BookOpen size={20} />,
    },
    {
      name: "view Assignments",
      path: "/teacher/assignments",
      icon: <BookOpen size={20} />,
    },
  ];

//login storing current user , and getting it to show how loggined 
    const teacher = JSON.parse(
    localStorage.getItem("user")
  );

  const navigate = useNavigate();

  const handleLogout = () => {
    // REMOVE DATA
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user");

    // REDIRECT LOGIN
    navigate("/");
  };

  return (
    <div className="fixed left-0 top-0 h-screen w-68 bg-[#073bb4] text-white flex flex-col border-r border-slate-800">
      {/* Student Branding */}
      <div className="p-6">
        <div className="flex items-center gap-2">
          <UserCheck className="text-indigo-500" size={24} />
          <h1 className="text-xl font-bold tracking-tight">Teacher Portal</h1>
        </div>
        <p className="text-[10px] text-indigo-400 font-semibold mt-1 uppercase tracking-widest">
          Academic Hub
        </p>
      </div>

      {/* Student Profile Card */}
      <div className="mx-4 mb-8 p-4 bg-[#1e293b] rounded-xl flex items-center gap-3 border border-slate-700">
        <div className="h-10 w-10 rounded-lg bg-indigo-600 flex items-center justify-center font-bold shadow-lg shadow-indigo-900/20">
          S
        </div>
        <div>
          <h2 className="text-sm font-semibold"> {teacher?.name}</h2>
          <p className="text-[10px] text-indigo-300 uppercase tracking-wider">
             {teacher?.email}
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1">
        <p className="text-[10px] font-bold text-slate-500 uppercase px-2 mb-4 tracking-widest">
          Academic
        </p>
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.path === "/student"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-900/20"
                  : "text-slate-400 hover:bg-[#1e293b] hover:text-white"
              }`
            }
          >
            {item.icon}
            <span className="text-sm font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-slate-800">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full text-slate-400 hover:text-red-400 transition-colors"
        >
          <LogOut size={20} />
          <span className="text-sm font-medium">Log Out</span>
        </button>
      </div>
    </div>
  );
};

export default TeacherSidebar;
