import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Apps from "./pages/Apps.jsx";
import AppDetail from "./pages/AppDetail.jsx";
import Contact from "./pages/Contact.jsx";
import Privacy from "./pages/legal/Privacy.jsx";
import Terms from "./pages/legal/Terms.jsx";
import Refund from "./pages/legal/Refund.jsx";
import Shipping from "./pages/legal/Shipping.jsx";
import ChildSafety from "./pages/legal/ChildSafety.jsx";
import DeleteAccount from "./pages/DeleteAccount.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="apps" element={<Apps />} />
        <Route path="apps/:slug" element={<AppDetail />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy-policy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="refund-policy" element={<Refund />} />
        <Route path="shipping-policy" element={<Shipping />} />
        <Route path="child-safety" element={<ChildSafety />} />
        <Route path="delete-account" element={<DeleteAccount />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
