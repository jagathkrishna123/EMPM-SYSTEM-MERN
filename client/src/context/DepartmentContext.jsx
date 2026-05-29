import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const DepartmentContext = createContext();

const DepartmentProvider = ({ children }) => {
  const [departments, setDepartments] = useState([]);

  const [editingId, setEditingId] = useState(null);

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
    fetchDepartments();
  }, []);

  return (
    <DepartmentContext.Provider
      value={{
        departments,
        setDepartments,
        fetchDepartments,
        editingId,
        setEditingId,
      }}
    >
      {children}
    </DepartmentContext.Provider>
  );
};

export default DepartmentProvider;