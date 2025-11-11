import { useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";

export default function Profile() {
  const dispatch = useDispatch();

  return (
    <div className="card">
      <h1>Your Profile</h1>
      <p>User authenticated ✅</p>

      <button className="logout-btn" onClick={() => dispatch(logout())}>
        Logout
      </button>
    </div>
  );
}
