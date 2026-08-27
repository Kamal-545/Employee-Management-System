import { useState } from "react";
import "./App.css";

function App() {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "IT",
    position: "",
    salary: "",
    status: "Active",
  });

  const [employees, setEmployees] = useState([
    {
      id: 1,
      employeeId: "EMP001",
      name: "Rahul Kumar",
      email: "rahul@gmail.com",
      phone: "9876543210",
      department: "IT",
      position: "React Developer",
      salary: 35000,
      status: "Active",
    },
    {
      id: 2,
      employeeId: "EMP002",
      name: "Priya Sharma",
      email: "priya@gmail.com",
      phone: "9876543211",
      department: "HR",
      position: "HR Executive",
      salary: 30000,
      status: "Active",
    },
    {
      id: 3,
      employeeId: "EMP003",
      name: "Arjun Reddy",
      email: "arjun@gmail.com",
      phone: "9876543212",
      department: "Sales",
      position: "Sales Executive",
      salary: 28000,
      status: "Inactive",
    },
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId !== null) {
      const updatedEmployees = employees.map((employee) => {
        if (employee.id === editingId) {
          return {
            ...employee,
            ...formData,
          };
        }

        return employee;
      });

      setEmployees(updatedEmployees);
      setEditingId(null);
    } else {
      const newEmployee = {
        id: Date.now(),
        employeeId: `EMP${String(employees.length + 1).padStart(3, "0")}`,
        ...formData,
      };

      setEmployees([...employees, newEmployee]);
    }

    clearForm();
  };

  const deleteEmployee = (id) => {
    const updatedEmployees = employees.filter(
      (employee) => employee.id !== id
    );

    setEmployees(updatedEmployees);
  };

  const editEmployee = (employee) => {
    setEditingId(employee.id);

    setFormData({
      name: employee.name,
      email: employee.email,
      phone: employee.phone,
      department: employee.department,
      position: employee.position,
      salary: employee.salary,
      status: employee.status,
    });

    setShowForm(true);
  };

  const clearForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      department: "IT",
      position: "",
      salary: "",
      status: "Active",
    });

    setShowForm(false);
    setEditingId(null);
  };

  return (
    <div className="app">

      <header className="navbar">
        <h2>Employee Management System</h2>
        <p>Admin</p>
      </header>

      <div className="layout">

        <aside className="sidebar">
          <h3>Menu</h3>

          <ul>
            <li>Dashboard</li>
            <li>Employees</li>
            <li>Add Employee</li>
          </ul>
        </aside>

        <main className="content">

          {showForm && (
            <div className="form-container">

              <h2>
                {editingId !== null
                  ? "Edit Employee"
                  : "Add Employee"}
              </h2>

              <form onSubmit={handleSubmit}>

                <div className="form-group">
                  <label>Name</label>

                  <input
                    type="text"
                    placeholder="Enter employee name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        name: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>

                  <input
                    type="email"
                    placeholder="Enter employee email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        email: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="form-group">
                  <label>Phone</label>

                  <input
                    type="text"
                    placeholder="Enter phone number"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        phone: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="form-group">
                  <label>Department</label>

                  <select
                    value={formData.department}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        department: e.target.value,
                      })
                    }
                  >
                    <option>IT</option>
                    <option>HR</option>
                    <option>Sales</option>
                    <option>Finance</option>
                    <option>Marketing</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Position</label>

                  <input
                    type="text"
                    placeholder="Enter position"
                    value={formData.position}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        position: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="form-group">
                  <label>Salary</label>

                  <input
                    type="number"
                    placeholder="Enter salary"
                    value={formData.salary}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        salary: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="form-group">
                  <label>Status</label>

                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        status: e.target.value,
                      })
                    }
                  >
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>

                <button type="submit" className="save-button">
                  {editingId !== null
                    ? "Update Employee"
                    : "Save Employee"}
                </button>

                <button
                  type="button"
                  className="cancel-button"
                  onClick={clearForm}
                >
                  Cancel
                </button>

              </form>
            </div>
          )}

          <div className="page-header">
            <h1>Employees</h1>

            <button
              className="add-button"
              onClick={() => {
                setEditingId(null);

                setFormData({
                  name: "",
                  email: "",
                  phone: "",
                  department: "IT",
                  position: "",
                  salary: "",
                  status: "Active",
                });

                setShowForm(true);
              }}
            >
              + Add Employee
            </button>
          </div>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Position</th>
                <th>Salary</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.employeeId}</td>
                  <td>{employee.name}</td>
                  <td>{employee.email}</td>
                  <td>{employee.department}</td>
                  <td>{employee.position}</td>
                  <td>₹{employee.salary}</td>
                  <td>{employee.status}</td>

                  <td>
                    <button
                      className="edit-button"
                      onClick={() => editEmployee(employee)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-button"
                      onClick={() => deleteEmployee(employee.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

        </main>
      </div>
    </div>
  );
}

export default App;