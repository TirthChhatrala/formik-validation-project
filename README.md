# 🧾 Formik Validation Project

This project demonstrates how to create a **custom reusable input component** using **Formik** and **Yup** validation in a React application.  
It includes strong validations for username, email, password, and age along with clean UI styling using CSS.

---

## 🚀 Project Features

### ✅ **1. Custom Reusable Input Component**
- One common input component for all form fields  
- Handles value, errors, and touched states  
- Easy to reuse and maintain

---

### ✅ **2. Validations Included**

#### **🔹 Username Validation**
- Only alphabets allowed (A–Z and a–z)  
- No numbers  
- No special characters  
- Minimum 3 characters  


---

#### **🔹 Email Validation**
- Must contain `@`  
- Must contain `.`  
- Must be in valid email format  


---

#### **🔹 Strong Password Validation**
Password must include:
- Minimum **8 characters**  
- At least **1 uppercase letter**  
- At least **1 lowercase letter**  
- At least **1 number**  
- At least **1 special character**  


---

#### **🔹 Age Validation**
- Must be a number  
- Minimum age = **18**  
- Maximum age = **60**  


---

## 📁 Folder Structure

```bash
formik-project/
│── public/
│── src/
│ ├── components/
│ │ └── CustomInput.js
│ ├── pages/
│ │ └── FormPage.js
│ ├── App.js
│ ├── index.js
│ ├── styles.css
│
└── package.json
```


---

## 📦 Installation & Setup

### 1️⃣ Create React project  
```bash

npx create-react-app formik-project

```

### 2️⃣ Move into project  
```bash
cd formik-project
```

### 3️⃣ Install Formik & Yup  

```bash
npm install formik yup
```


### 4️⃣ Start development server  

```
npm start
```


---

## 🎨 Styling  
The UI is designed using a simple and clean CSS layout.  
Styles are written inside **styles.css**.

---

## 📄 Pages & Components

### **📌 CustomInput.js**
Reusable input component for all fields.

### **📌 FormPage.js**
Contains form structure and all validation logic using Formik + Yup.

### **📌 App.js**
Loads the FormPage component.


---

## 📌 Output  
- User gets instant validation error messages  
- Form will not submit until all fields meet the rules  
- Data printed in console after successful submit  

---

## 🛠 Technologies Used
- React.js  
- Formik  
- Yup  
- Plain CSS  

---

## 📜 License
This project is free to use for learning and practice.

---

## 🙌 Author
**Chhatrala Tirth**  
React & MERN Stack Developer


