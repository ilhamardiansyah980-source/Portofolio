export default function Navbar({ currentUser, onLogout }) {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <h1>User Management</h1>
      </div>

      <div className="navbar-user">
        <span className="user-info">
          {currentUser.name}{' '}
          <span className={`role-badge role-${currentUser.role}`}>
            {currentUser.role}
          </span>
        </span>
        <button className="btn btn-secondary" onClick={onLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}
