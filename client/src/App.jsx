
import { useEffect, useState } from 'react';
import './App.css';

// API configuration for local development and deployment
const API = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/applications`;

const emptyForm = {
  company: '',
  role: '',
  status: 'Applied',
  date: ''
};

function App() {
  const [applications, setApplications] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  // Fetch applications from MongoDB
  const fetchApplications = async () => {
    try {
      const response = await fetch(API);

      if (!response.ok) {
        throw new Error('Failed to load applications');
      }

      const data = await response.json();

      setApplications(data);
      setError('');
    } catch {
      setError('Cannot connect to backend. Check port 5000.');
    } finally {
      setLoading(false);
    }
  };

  // Initial data fetching
  useEffect(() => {
    let active = true;

    const loadApplications = async () => {
      try {
        const response = await fetch(API);

        if (!response.ok) {
          throw new Error('Failed to load applications');
        }

        const data = await response.json();

        if (active) {
          setApplications(data);
          setError('');
        }
      } catch {
        if (active) {
          setError('Cannot connect to backend. Check port 5000.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadApplications();

    return () => {
      active = false;
    };
  }, []);

  // Handle form inputs
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Add or update application
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const url = editingId
        ? `${API}/${editingId}`
        : API;

      const response = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Save failed');
      }

      setForm(emptyForm);
      setEditingId(null);

      await fetchApplications();
    } catch (err) {
      setError(err.message || 'Could not save application.');
    }
  };

  // Edit application using MongoDB _id
  const handleEdit = (item) => {
    setForm({
      company: item.company || '',
      role: item.role || '',
      status: item.status || 'Applied',
      date: item.date
        ? new Date(item.date).toISOString().slice(0, 10)
        : ''
    });

    setEditingId(item._id);
    setError('');
  };

  // Delete application using MongoDB _id
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this application?')) return;

    try {
      const response = await fetch(`${API}/${id}`, {
        method: 'DELETE'
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Delete failed');
      }

      if (editingId === id) {
        setEditingId(null);
        setForm(emptyForm);
      }

      await fetchApplications();
    } catch (err) {
      setError(err.message || 'Could not delete application.');
    }
  };

  // Cancel editing
  const handleCancel = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError('');
  };

  // Search and filter applications
  const filteredApplications = applications.filter((item) => {
    const matchesSearch =
      (item.company || '').toLowerCase().includes(search.toLowerCase()) ||
      (item.role || '').toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === 'All' || item.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  // Dashboard statistics
  const interviews = applications.filter(
    item => item.status === 'Interview'
  ).length;

  const offers = applications.filter(
    item => item.status === 'Offer'
  ).length;

  return (
    <div className="app">

      <aside className="sidebar">
        <h2>CareerTrack</h2>

        <nav>
          <p className="active">Dashboard</p>
          <p>Applications</p>
          <p>Interviews</p>
        </nav>
      </aside>

      <main className="main-content">

        <header>
          <h1>Dashboard</h1>
          <p>Track your job search journey</p>
        </header>

        <section className="stats">

          <div className="stat-card">
            <h3>Total Applications</h3>
            <h2>{applications.length}</h2>
          </div>

          <div className="stat-card">
            <h3>Interviews</h3>
            <h2>{interviews}</h2>
          </div>

          <div className="stat-card">
            <h3>Offers</h3>
            <h2>{offers}</h2>
          </div>

        </section>

        <section className="applications">

          <h2>
            {editingId ? 'Edit Application' : 'Add Application'}
          </h2>

          <form onSubmit={handleSubmit}>

            <input
              name="company"
              placeholder="Company name"
              value={form.company}
              onChange={handleChange}
              required
              maxLength={100}
            />

            <input
              name="role"
              placeholder="Job role"
              value={form.role}
              onChange={handleChange}
              required
              maxLength={100}
            />

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option>Applied</option>
              <option>Interview</option>
              <option>Offer</option>
              <option>Rejected</option>
            </select>

            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
            />

            <button type="submit">
              {editingId ? 'Update Application' : 'Add Application'}
            </button>

            {editingId && (
              <button type="button" onClick={handleCancel}>
                Cancel
              </button>
            )}

          </form>

          {error && <p className="error">{error}</p>}

          <h2>Recent Applications</h2>

          <input
            type="text"
            placeholder="Search company or role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>

          {loading ? (
            <p>Loading...</p>
          ) : filteredApplications.length === 0 ? (
            <p>No applications found.</p>
          ) : (
            <div>
              {filteredApplications.map(item => (
                <div
                  className="application-item"
                  key={item._id}
                >

                  <h3>{item.company}</h3>

                  <p>{item.role} | {item.status}</p>

                  <p>
                    {item.date
                      ? new Date(item.date).toLocaleDateString()
                      : 'No date'}
                  </p>

                  <button onClick={() => handleEdit(item)}>
                    Edit
                  </button>

                  <button onClick={() => handleDelete(item._id)}>
                    Delete
                  </button>

                </div>
              ))}
            </div>
          )}

        </section>

      </main>
    </div>
  );
}

export default App;
