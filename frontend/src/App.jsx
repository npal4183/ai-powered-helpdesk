import { createBrowserRouter, RouterProvider } from "react-router-dom";

import AppLayout from "./components/layout/AppLayout";
import Dashboard from "./pages/Dashboard";

const reouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />
      },
      {
        path: "tickets",
        element: <h1>Tickets - Coming soon</h1>
      },
      {
        path: "settings",
        element: <h1>Setting - Coming soon</h1>
      }
    ]
  }
]);

function App() {
  return <RouterProvider router={reouter} />
}

export default App;