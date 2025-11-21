import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import CustomInput from "../components/CustomInput";

const FormPage = () => {

  const formik = useFormik({
    initialValues: {
      username: "",
      email: "",
      password: "",
      age: "",
    },

    validationSchema: Yup.object({
        username: Yup.string()
        .required("Username is required")
        .min(3, "Minimum 3 characters")
        .matches(/^[A-Za-z]+$/, "Only alphabets are allowed (A–Z, a–z)"),
      
      
        email: Yup.string()
        .required("Email is required")
        .email("Invalid email format")
        .test("has-at", "Email must contain @", (value) =>
          value ? value.includes("@") : false
        )
        .test("has-dot", "Email must contain .", (value) =>
          value ? value.includes(".") : false
        ),
      
      
        password: Yup.string()
        .required("Password is required")
        .min(8, "Password must be at least 8 characters long")
        .matches(/[A-Z]/, "Password must contain at least 1 uppercase letter")
        .matches(/[a-z]/, "Password must contain at least 1 lowercase letter")
        .matches(/[0-9]/, "Password must contain at least 1 number")
        .matches(/[@$!%*?&#^()\-_=+{}[\]|;:'",.<>/~`]/, "Password must contain at least 1 special character"),
      
      
      age: Yup.number()
        .required("Age is required")
        .min(18, "Minimum age is 18")
        .max(60, "Maximum age is 60"),
    }),

    onSubmit: (values) => {
      alert("Form Submitted Successfully!");
      console.log(values);
    },
  });


  return (
    <div className="form-container">
      <h2 className="form-title">Formik Form</h2>

      <form onSubmit={formik.handleSubmit}>

        <CustomInput
          label="Username"
          name="username"
          type="text"
          value={formik.values.username}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.errors.username}
          touched={formik.touched.username}
        />

        <CustomInput
          label="Email"
          name="email"
          type="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.errors.email}
          touched={formik.touched.email}
        />

        <CustomInput
          label="Password"
          name="password"
          type="password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.errors.password}
          touched={formik.touched.password}
        />

        <CustomInput
          label="Age"
          name="age"
          type="number"
          value={formik.values.age}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.errors.age}
          touched={formik.touched.age}
        />

        <button className="submit-btn" type="submit">Submit</button>
      </form>
    </div>
  );
};

export default FormPage;
