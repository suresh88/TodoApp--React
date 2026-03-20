import React from "react";


const EmployeeList = ({ userdata, onDelete, onEdit, startIndex }) => {
  return (
    <>
  {/*   display data in ui */}
      {userdata.length === 0 ? (
        <p className="no_data">No Details Available!</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>S.No</th>
              <th>Name</th>
              <th>Role</th>
              <th>Mobile</th>
              <th>Age</th>
              <th>Salary</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {userdata.map((emp, i) => (
              <tr key={emp.id}>
                <td>{startIndex + i + 1}</td> 
                <td>{emp.name}</td>
                <td>{emp.role}</td>
                <td>{emp.mobile}</td>
                <td>{emp.age}</td>
                <td>{emp.salary}</td>
                <td>
                  <button className="edit_button" onClick={() => onEdit(startIndex + i)}>
                    Edit
                  </button>
                  <button className="delete_button" onClick={() => onDelete(startIndex + i)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      )}
    </>
  );
};

export default EmployeeList;