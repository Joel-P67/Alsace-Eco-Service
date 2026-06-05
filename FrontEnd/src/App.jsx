// FrontEnd/src/App.jsx

import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout/MainLayout";
import { mainRoutes } from "./routes/mainRoutes";

export default function App() {
  return (
    <BrowserRouter basename="/Alsace-Eco-Service">
      <Routes>
        <Route element={<MainLayout />}>
          {mainRoutes.map(({ path, element }) => (
            <Route key={path} path={path} element={element} />
          ))}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}