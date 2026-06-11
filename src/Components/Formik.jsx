import React from "react";
import { useFormik } from "formik";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const Formik = () => {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      username: "",
      email: "",
      password: "",
    },
    validationSchema: yup.object({
      username: yup
        .string()
        .min(3, "Username must be at least 3 characters")
        .max(33, "Username must be at most 33 characters")
        .required("Username is required"),
      email: yup
        .string()
        .email("Invalid email address")
        .required("Email is required"),
      password: yup
        .string()
        .min(8, "Password must be at least 8 characters")
        .matches(
          /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[#?!@$%^&*\-]).{8,}$/,
          "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character",
        )
        .required("Password is required"),
    }),
    onSubmit: (values) => {
      const existing = JSON.parse(localStorage.getItem("users")) || [];
      existing.push(values);
      localStorage.setItem("users", JSON.stringify(existing));
      axios
        .post("http://localhost:8799/users", values)
        .then((res) => {
          console.log(res);
          toast.success("User registered successfully");
        })
        .catch((err) => {
          console.log(err);
        });
      formik.setValues({
        username: "",
        email: "",
        password: "",
      });
      navigate("/login");
    },
  });

  return (
    <div>
      <form onSubmit={formik.handleSubmit} action="">
        <input
          value={formik.values.username}
          name="username"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          type="text"
          placeholder="Username"
        />
        <p>{formik.values.username && formik.errors.username}</p>
        <input
          value={formik.values.email}
          name="email"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          type="text"
          placeholder="Email"
        />
        <p>{formik.values.email && formik.errors.email}</p>
        <input
          value={formik.values.password}
          name="password"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          type="password"
          placeholder="Password"
        />
        <p>{formik.values.password && formik.errors.password}</p>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Formik;
