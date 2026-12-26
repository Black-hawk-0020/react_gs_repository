import { Outlet, Link } from "react-router-dom";
import "./style.css";
export const Home = () => {
  return (
    <>
      <div className="navigation">
        <Link to="/">Home</Link>
        <Link to="about">About</Link>
        <Link to="contacts">Contacts</Link>
        <Link to="courses">Courses</Link>
        <Link to="teachers">Teachers</Link>
      </div>
      <hr />
      <Outlet />
    </>
  );
};
