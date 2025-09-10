import { NavLink, Outlet } from "react-router-dom";

export default function Header() {

  return (
    <div>
      <div style={{ display: "flex", gap: "10px", fontSize: "20px" }}>
        <NavLink
          to="home"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Home
        </NavLink>
        <NavLink
          to="product"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Product
        </NavLink>
        <NavLink
          to="detail"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Detail
        </NavLink>
      </div>
      <Outlet />
    </div>
  );
}
