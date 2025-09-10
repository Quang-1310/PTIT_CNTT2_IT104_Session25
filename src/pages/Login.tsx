import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

type AccountType = {
  email: string;
  password: string;
};

export default function Login() {
  const dataLocal:AccountType[] = JSON.parse(localStorage.getItem("account") || "[]");
  const [user, setUser] = useState<AccountType>({email:"", password:""});
  const handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    const {name, value} = event.target;
    setUser({...user, [name]: value});
  }
  const navigate = useNavigate();

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if(user.email === ""){
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Email không được để trống",
      });
      return;
    }
    if(user.password === ""){
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Mật khẩu không được để trống",
      });
        return;
    }

    const foundUser = dataLocal.find(
      (acc) => acc.email === user.email && acc.password === user.password
    );

    if(!foundUser){ 
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Email hoặc mật khẩu không chính xác",
      });
      return;
    }

    if(foundUser){
      localStorage.setItem("user", JSON.stringify(foundUser));
        Swal.fire({
          icon: "success",
          title: "Đăng nhập thành công!",
          showConfirmButton: false,
          timer: 1000, 
        }).then(() => {
          navigate("/homepage");
        });
      return;
    }
  }
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#f9fafb",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "30px",
          borderRadius: "10px",
          width: "350px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          textAlign: "center",
        }}
      >

        <h1
          style={{
            fontSize: "20px",
            fontWeight: "600",
            marginBottom: "20px",
          }}
        >
          Login account
        </h1>

        <form onSubmit={handleSubmit}>
          <div style={{ textAlign: "left", marginBottom: "15px" }}>
            <label style={{ fontSize: "14px", fontWeight: "500" }}>
              Your email
            </label>
            <input
              type="email"
              placeholder="name@company.com"
              name="email"
              onChange={handleInput}
              style={{
                width: "100%",
                padding: "10px",
                marginTop: "5px",
                border: "1px solid #d1d5db",
                borderRadius: "6px",
              }}
            />
          </div>

          <div style={{ textAlign: "left", marginBottom: "20px" }}>
            <label style={{ fontSize: "14px", fontWeight: "500" }}>
              Password
            </label>
            <input
              type="password"
              name="password"
              onChange={handleInput}
              style={{
                width: "100%",
                padding: "10px",
                marginTop: "5px",
                border: "1px solid #d1d5db",
                borderRadius: "6px",
              }}
            />
          </div>

          <button
            type="submit"    
            style={{
              width: "100%",
              backgroundColor: "#2563eb",
              color: "#fff",
              padding: "10px",
              border: "none",
              borderRadius: "6px",
              fontWeight: "500",
              cursor: "pointer",
            }}
          >
            Login an account
          </button>
        </form>

        <p style={{ fontSize: "14px", marginTop: "15px" }}>
          Already have an account?{" "}
          <NavLink to={"/register"}>Register here</NavLink>
        </p>
      </div>
    </div>
  );
}
