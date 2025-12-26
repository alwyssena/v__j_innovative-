import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Registration() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email:"",
    PhoneNumber: "",
    gender: "Male",
    dob: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

console.log("Submitting form data:", formData);
const genderMap = {
  Male: "M",
  Female: "F",
  Transgender: "T",
};

axios.post("http://127.0.0.1:8000/VJISS/create_user", {
  first_name: formData.firstName,
  last_name: formData.lastName,
  email: formData.email,
  phone_number: formData.PhoneNumber,
  password: formData.password,
  confirm_password: formData.confirmPassword,
  gender: genderMap[formData.gender],
  date_of_birth: formData.dob,
})
.then(res => {
  console.log("Success:", res.data);
})
.catch(err => {
  console.error("Error:", err.response?.data);
});





   


    // API call here
  };

  return (
   <>
   <form onSubmit={handleSubmit}>
                  {/* First Name */}
                  <div >
                    <label htmlFor="firstName">First Name</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Last Name */}
                  <div className="field padding-bottom--24">
                    <label htmlFor="lastName">Last Name</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  {/* Email */}
                  <div className="field padding-bottom--24">
                    <label htmlFor="email">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email || ''}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Mobile */}
                  <div className="field padding-bottom--24">
                    <label htmlFor="PhoneNumber">Mobile</label>
                    <input
                      type="tel"
                      id="PhoneNumber"
                      name="PhoneNumber"
                      pattern="[6-9][0-9]{9}"
                      placeholder="10-digit mobile number"
                      value={formData.PhoneNumber || ''}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Gender */}
                  <div className="field padding-bottom--24">
                    <label htmlFor="gender">Gender</label>
                    <select
                      id="gender"
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      
                      required
                      style={{ width: "100%", height: "44px" }}
                    >
                      
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  {/* Date of Birth */}
                  <div className="field padding-bottom--24">
                    <label htmlFor="dob">Date of Birth</label>
                    <input
                      type="date"
                      id="dob"
                      name="dob"
                      value={formData.dob}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Password */}
                  <div className="field padding-bottom--24">
                    <label htmlFor="password">Password</label>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      value={formData.password || ''}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Confirm Password */}
                  <div className="field padding-bottom--24">
                    <label htmlFor="confirmPassword">Confirm Password</label>
                    <input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword||''}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Submit */}
                  <div className="field padding-bottom--24">
                    <input type="submit" value="Create Account" />
                  </div>
                </form>
   </>
  );
}


export default Registration;
