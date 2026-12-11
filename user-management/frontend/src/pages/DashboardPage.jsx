import { useState } from 'react';
import Navbar from '../components/Navbar';
import UserModal from '../components/UserModal';

export default function DashboardPage({
  currentUser,
  users,
  onLogout,
  onCreateUser,
  onUpdateUser,
  onDeleteUser,
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const isAdmin = currentUser.role === 'admin';
  const totalAdmins = users.filter((u) => u.role === 'admin').length;
  const totalRegularUsers = users.filter((u) => u.role === 'user').length;

  const openCreateModal = () => {
    setSelectedUser(null);
    setIsModalOpen(true);
  };

  const openEditModal = (user) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleSave = (formData) => {
    if (formData.id) {
      onUpdateUser(formData);
    } else {
      onCreateUser(formData);
    }
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  return (
    <div className="app-layout">
      <Navbar currentUser={currentUser} onLogout={onLogout} />

      <main className="dashboard-content">
        <section className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">Total Users</span>
            <strong className="stat-value">{users.length}</strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">Admins</span>
            <strong className="stat-value">{totalAdmins}</strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">Regular Users</span>
            <strong className="stat-value">{totalRegularUsers}</strong>
          </div>
        </section>

        <section className="table-card">
          <div className="table-header">
            <div>
              <h2>Users</h2>
              <p className="subtitle">
                {isAdmin
                  ? 'You have admin access to create, edit, and delete users.'
                  : 'You have read-only user access.'}
              </p>
            </div>

            {isAdmin && (
              <button className="btn btn-primary" onClick={openCreateModal}>
                + Add User
              </button>
            )}
          </div>

          <div className="table-responsive">
            <table className="users-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  {isAdmin && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>#{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`role-badge role-${user.role}`}>
                        {user.role}
                      </span>
                    </td>
                    {isAdmin && (
                      <td className="action-buttons">
                        <button
                          className="btn btn-small btn-secondary"
                          onClick={() => openEditModal(user)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-small btn-danger"
                          disabled={user.id === currentUser.id}
                          onClick={() => onDeleteUser(user.id)}
                          title={
                            user.id === currentUser.id
                              ? 'You cannot delete your own account'
                              : 'Delete user'
                          }
                        >
                          Delete
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {isModalOpen && (
        <UserModal
          user={selectedUser}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
