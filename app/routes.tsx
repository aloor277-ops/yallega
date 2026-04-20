import { createBrowserRouter } from "react-router";
import Frame1Location from "./pages/Frame1Location";
import Frame2Restaurants from "./pages/Frame2Restaurants";
import Frame3Menu from "./pages/Frame3Menu";
import Frame4Checkout from "./pages/Frame4Checkout";
import Frame5Confirmation from "./pages/Frame5Confirmation";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Frame1Location,
  },
  {
    path: "/frame2",
    Component: Frame2Restaurants,
  },
  {
    path: "/frame3",
    Component: Frame3Menu,
  },
  {
    path: "/frame4",
    Component: Frame4Checkout,
  },
  {
    path: "/frame5",
    Component: Frame5Confirmation,
  },
]);
