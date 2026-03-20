import React, { useState, useEffect } from "react";
import "./EmployeeForm.css";
import EmployeeList from "./EmployeeList";

/* store in localstore */
const savedEmployees = localStorage.getItem("employees");
const initialEmployees = savedEmployees ? JSON.parse(savedEmployees) : [];

const EmployeeForm = () => {
  /* usestate */
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    id: null,
    name: "",
    role: "",
    mobile: "",
    age: "",
    salary: "",
  });

  const [employees, setEmployees] = useState(initialEmployees);
  const [editIndex, setEditIndex] = useState(null);
  const [filters, setFilters] = useState({
    name: "",
    role: "",
    mobile: "",
    age: "",
    salary: "",
    selectedFilter: "",
  });

  const [errors, setErrors] = useState({});

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filters, employees]);

  // Validation
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required!";
    else if (!/^[A-Za-z ]+$/.test(formData.name))
      newErrors.name = "Only letters allowed!";

    if (!formData.role.trim()) newErrors.role = "Role is required!";

    if (!/^\d{10}$/.test(formData.mobile))
      newErrors.mobile = "Mobile must be 10 digits!";

    if (!formData.age) newErrors.age = "Age is required!";
    if (!formData.salary) newErrors.salary = "Salary is required!";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // add employee
  const handleAddClick = () => {
    setFormData({ id: null, name: "", role: "", mobile: "", age: "", salary: "" });
    setErrors({});
    setEditIndex(null);
    setShowModal(true);
  };

  // submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    if (editIndex !== null) {
      const updated = [...employees];
      updated[editIndex] = { ...formData };
      setEmployees(updated);
      alert("Employee Updated Successfully!");
    } else {
      setEmployees([...employees, { ...formData, id: Date.now() }]);
      alert("Employee Added Successfully!");
    }

    setEditIndex(null);
    setShowModal(false);
  };

  // delete
  const handleDelete = (index) => {
    if (window.confirm("Are you sure to delete?")) {
      setEmployees(employees.filter((_, i) => i !== index));
    }
  };

  // edit
  const handleEdit = (index) => {
    setFormData(employees[index]);
    setEditIndex(index);
    setShowModal(true);
  };

  // filter + pagination
  const selectedFilter = filters.selectedFilter || "";
  const filteredData = employees.filter((emp) => {
    if (!selectedFilter) return true;

    const value = (filters[selectedFilter] || "").toLowerCase();
    return emp[selectedFilter]?.toString().toLowerCase().includes(value);
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  const currentData = filteredData.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  return (<>
    <div className="form_container">
      <h1>Employee Form</h1>

      <div className="top_bar">
        <div className="filter_container">
          <select
            value={filters.selectedFilter}
            onChange={(e) =>
              setFilters({
                name: "",
                role: "",
                mobile: "",
                age: "",
                salary: "",
                selectedFilter: e.target.value
              })
            }
          >
            <option value="">Select Filter</option>
            <option value="name">Name</option>
            <option value="role">Role</option>
            <option value="mobile">Mobile</option>
            <option value="age">Age</option>
            <option value="salary">Salary</option>
          </select>

          <input
            type="text"
            placeholder="Enter value..."
            disabled={!filters.selectedFilter}
            value={filters[filters.selectedFilter] || ""}
            onChange={(e) =>
              setFilters({
                ...filters,
                [filters.selectedFilter]: e.target.value
              })
            }
          />
        </div>

        <button className="add_button" onClick={handleAddClick}>
          Add Employee
        </button>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="modal">
          <div className="modal_content">
            <h4>Enter Employee Details</h4>

            <form onSubmit={handleSubmit}>
              <input type="text" placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
              {errors.name && <p className="error">{errors.name}</p>}

              <input type="text" placeholder="Role"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })} />
              {errors.role && <p className="error">{errors.role}</p>}

              <input type="text" placeholder="Mobile"
                value={formData.mobile}
                onChange={(e) => {
                  if (/^\d*$/.test(e.target.value)) {
                    setFormData({ ...formData, mobile: e.target.value });
                  }
                }} />
              {errors.mobile && <p className="error">{errors.mobile}</p>}

              <input type="number" placeholder="Age"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })} />
              {errors.age && <p className="error">{errors.age}</p>}

              <input type="number" placeholder="Salary"
                value={formData.salary}
                onChange={(e) => setFormData({ ...formData, salary: e.target.value })} />
              {errors.salary && <p className="error">{errors.salary}</p>}

              <div className="modal_buttons">
                <button type="submit">Submit</button>
                <button type="button" onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EMPLOYEE LIST */}
      <EmployeeList
        userdata={currentData}
        onDelete={handleDelete}
        onEdit={handleEdit}
        startIndex={indexOfFirstItem}
      />
 {/* PAGINATION */}
      <div className="pagination">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Prev
        </button>

        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={currentPage === i + 1 ? "active" : ""}
          >
            {i + 1}
          </button>
        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </button>
      </div>

    </div>
     </>
  );
};

export default EmployeeForm;