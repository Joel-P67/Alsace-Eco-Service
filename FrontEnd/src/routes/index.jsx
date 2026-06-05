import { BrowserRouter, Routes } from "react-router-dom";
import { mainRoutes } from "./mainRoutes";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>{mainRoutes}</Routes>
    </BrowserRouter>
  );
}