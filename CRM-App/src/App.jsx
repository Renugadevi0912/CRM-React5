import { useState } from "react";
import "./App.css";

const initialCustomers = [
  {
    id: 1,
    name: "Arun Kumar",
    email: "arun@gmail.com",
    phone: "9876543210",
    company: "Tech Solutions",
    status: "Active",
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya@gmail.com",
    phone: "9876543211",
    company: "Digital World",
    status: "Active",
  },
  {
    id: 3,
    name: "Rahul Singh",
    email: "rahul@gmail.com",
    phone: "9876543212",
    company: "Creative Studio",
    status: "Inactive",
  },
  {
    id: 4,
    name: "Divya Raj",
    email: "divya@gmail.com",
    phone: "9876543213",
    company: "Smart Solutions",
    status: "Active",
  },
];

function App() {
  const [customers, setCustomers] = useState(initialCustomers);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    status: "Active",
  });

  const filteredCustomers = customers.filter((customer) =>
    `${customer.name} ${customer.email} ${customer.company}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addCustomer = (e) => {
    e.preventDefault();

    const newCustomer = {
      id: Date.now(),
      ...formData,
    };

    setCustomers([...customers, newCustomer]);

    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      status: "Active",
    });

    setShowForm(false);
  };

  const deleteCustomer = (id) => {
    setCustomers(
      customers.filter((customer) => customer.id !== id)
    );
  };

  return (
    <div className="app">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2>💼 CRM Pro</h2>

        <nav>
          <a href="#dashboard">📊 Dashboard</a>
          <a href="#customers">👥 Customers</a>
          <a href="#reports">📈 Reports</a>
          <a href="#settings">⚙️ Settings</a>
        </nav>

        <div className="sidebar-footer">
          <p>© 2026 CRM Pro</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <header className="header">
          <div>
            <h1>Customer Dashboard</h1>
            <p>Manage your customers and business relationships</p>
          </div>

          <div className="profile">
            👤 Renuga Devi
          </div>
        </header>

        {/* Statistics */}
        <section className="stats" id="dashboard">
          <div className="stat-card">
            <span>👥</span>
            <h3>{customers.length}</h3>
            <p>Total Customers</p>
          </div>

          <div className="stat-card">
            <span>✅</span>
            <h3>
              {
                customers.filter(
                  (customer) => customer.status === "Active"
                ).length
              }
            </h3>
            <p>Active Customers</p>
          </div>

          <div className="stat-card">
            <span>🆕</span>
            <h3>12</h3>
            <p>New Customers</p>
          </div>

          <div className="stat-card">
            <span>💰</span>
            <h3>₹2.5L</h3>
            <p>Total Revenue</p>
          </div>
        </section>

        {/* Customer Section */}
        <section className="customer-section" id="customers">
          <div className="section-header">
            <div>
              <h2>Customers</h2>
              <p>Manage your customer information</p>
            </div>

            <button
              className="add-btn"
              onClick={() => setShowForm(!showForm)}
            >
              + Add Customer
            </button>
          </div>

          {/* Add Customer Form */}
          {showForm && (
            <form className="customer-form" onSubmit={addCustomer}>
              <h3>Add New Customer</h3>

              <div className="form-grid">
                <input
                  type="text"
                  name="name"
                  placeholder="Customer Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

                <input
                  type="text"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />

                <input
                  type="text"
                  name="company"
                  placeholder="Company Name"
                  value={formData.company}
                  onChange={handleChange}
                  required
                />

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <button type="submit" className="save-btn">
                Save Customer
              </button>
            </form>
          )}

          {/* Search */}
          <div className="search-container">
            <input
              type="text"
              placeholder="🔍 Search customers by name, email or company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Customer Table */}
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Company</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredCustomers.length > 0 ? (
                  filteredCustomers.map((customer) => (
                    <tr key={customer.id}>
                      <td>
                        <strong>{customer.name}</strong>
                      </td>

                      <td>{customer.email}</td>

                      <td>{customer.phone}</td>

                      <td>{customer.company}</td>

                      <td>
                        <span
                          className={
                            customer.status === "Active"
                              ? "status active"
                              : "status inactive"
                          }
                        >
                          {customer.status}
                        </span>
                      </td>

                      <td>
                        <button
                          className="delete-btn"
                          onClick={() =>
                            deleteCustomer(customer.id)
                          }
                        >
                          🗑️ Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="no-data">
                      No customers found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Reports */}
        <section className="reports" id="reports">
          <h2>Business Overview</h2>

          <div className="report-cards">
            <div>
              <h3>Customer Growth</h3>
              <p>📈 +24% this month</p>
            </div>

            <div>
              <h3>Customer Satisfaction</h3>
              <p>⭐ 92% positive feedback</p>
            </div>

            <div>
              <h3>Conversion Rate</h3>
              <p>🎯 68% successful leads</p>
            </div>
          </div>
        </section>

        <footer>
          <p>© 2026 CRM Pro | Built with React.js</p>
        </footer>
      </main>
    </div>
  );
}

export default App;