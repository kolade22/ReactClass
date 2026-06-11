import { Route, Routes, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Home from "./Home";
import AddTodo from "./Components/AddTodo";
import Todo from "./Components/Todo";
import NotFound from "./Components/NotFound";
import Navbar from "./Components/Navbar";
import HTTP from "./Components/HTTP";
import Post from "./Components/Post";
import Formik from "./Components/Formik";
// import Login from "./Components/Login";

const App = () => {
  const location = useLocation();
  const pathnames = ["/home", "/addtodo", "/todo"];
  return (
    <div>
      {pathnames.includes(location.pathname) && <Navbar />}
      <ToastContainer />
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/addtodo" element={<AddTodo />} />
        <Route path="/todo" element={<Todo />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/api" element={<HTTP />} />
        <Route path="/post/:id" element={<Post />} />
        <Route path="/form" element={<Formik />} />
        {/* <Route path="/login" element={<Login />} /> */}
      </Routes>
    </div>
  );
};

export default App;
