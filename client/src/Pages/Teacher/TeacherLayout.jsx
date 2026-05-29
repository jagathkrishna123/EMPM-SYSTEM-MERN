

import React from 'react';
import { Outlet } from 'react-router-dom';
import TeacherSidebar from './TeacherSidebar';

const TeacherLayout = () => {
  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <TeacherSidebar/>

      {/* Content */}
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          {/* This renders the child components from your admin routes */}
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default TeacherLayout;