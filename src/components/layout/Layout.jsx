import React from "react";
import { Link, Outlet } from "react-router";

const Layout = () => {
  return (
    <div>
      <header>
        <div className="flex items-center justify-center gap-10 p-2.5 shadow">
          <p>ASYNC ▶ </p>
          <Link to={"/"}>
            <p>Crud 1</p>
          </Link>

          <Link to={"crud2"}>
            <p>Crud 2</p>
          </Link>

          <Link to={"crud3"}>
            <p>Crud 3</p>
          </Link>

          <Link to={"crud4"}>
            <p>Crud 4</p>
          </Link>

          <Link to={"crud5"}>
            <p>Crud 5</p>
          </Link>
        </div>

        <div className="flex items-center justify-center gap-10 p-2.5 shadow">
          <p>SYNC ▶ </p>
          <Link to={"crud6"}>
            <p>Crud 6</p>
          </Link>

          <Link to={"crud7"}>
            <p>Crud 7</p>
          </Link>

          <Link to={"crud8"}>
            <p>Crud 8</p>
          </Link>

          <Link to={"crud9"}>
            <p>Crud 9</p>
          </Link>

          <Link to={"crud10"}>
            <p>Crud 10</p>
          </Link>
        </div>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
