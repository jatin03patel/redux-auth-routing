import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="card">
      <h1>Dashboard</h1>
      <p>You are logged in ✅</p>

      <Link className="link-btn" to="/profile">
        Go to Profile
      </Link>
    </div>
  );
}
