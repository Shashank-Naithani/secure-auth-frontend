import React from "react";
import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import UserNavbar from "../components/user/UserNavbar";

const AuthLayout = () => {
  return (
    <>
      <header>
        <UserNavbar />
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  );
};

export default AuthLayout;
