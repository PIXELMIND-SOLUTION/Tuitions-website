import "./App.css";
import HomePage from "./components/Home";
import SubjectsSection from "./components/SubjectSection";
import SingleSubject from "./components/SingleSubject";

import { RouterProvider, createBrowserRouter } from "react-router-dom";
import AppLayout from "./AppLayout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/subject/:name", element: <SingleSubject /> },
      { path: "/allsubjects", element: <SubjectsSection /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
