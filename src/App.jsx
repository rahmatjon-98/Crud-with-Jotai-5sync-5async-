import React from "react";
import { Route, Routes } from "react-router";
import Layout from "./components/layout/Layout";
import Crud1 from "./components/page1/crud1";
import Crud2 from "./components/page2/crud2";
import Crud3 from "./components/page3/crud3";
import Crud4 from "./components/page4/crud4";
import Crud5 from "./components/page5/crud5";
import Crud6 from "./components/page6/crud6";
import Crud7 from "./components/page7/crud7";
import Crud8 from "./components/page8/crud8";
import Crud9 from "./components/page9/crud9";
import Crud10 from "./components/page10/crud10";
const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Crud1 />} />
        <Route path="crud2" element={<Crud2 />} />
        <Route path="crud3" element={<Crud3 />} />
        <Route path="crud4" element={<Crud4 />} />
        <Route path="crud5" element={<Crud5 />} />
        <Route path="crud6" element={<Crud6 />} />
        <Route path="crud7" element={<Crud7 />} />
        <Route path="crud8" element={<Crud8 />} />
        <Route path="crud9" element={<Crud9 />} />
        <Route path="crud10" element={<Crud10 />} />
      </Route>
    </Routes>
  );
};

export default App;
