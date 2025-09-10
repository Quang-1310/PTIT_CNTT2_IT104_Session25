import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2';

type AccountType = {
  email: string;
  password: string;
  confirmPassWord: string;
};

export default function Register() {
    const [account, setAccount] = useState({email:"", password:"", confirmPassWord:""});
    const dataLocal: AccountType[] = JSON.parse(localStorage.getItem("account") || "[]");
    const navigate = useNavigate();

    const handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = event.target;
        setAccount({...account, [name]: value});
    } 

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        if(account.email === ""){
            Swal.fire({
              icon: "error",
              title: "Oops...",
              text: "Email không được để trống",
            });
            return;
        }
        if(account.password === ""){
            Swal.fire({
              icon: "error",
              title: "Oops...",
              text: "Mật khẩu không được để trống",
            });
            return;
        }
        if(account.confirmPassWord === ""){
            Swal.fire({
              icon: "error",
              title: "Oops...",
              text: "Mật khẩu xác nhận không được để trống",
            });
            return;
        }
        if(dataLocal.find((data) => data.email === account.email)){
            Swal.fire({
              icon: "error",
              title: "Oops...",
              text: "Email không được trùng",
            });
            return
        }

        localStorage.setItem("account", JSON.stringify([...dataLocal, account]));
        Swal.fire({
          icon: "success",
          title: "Đăng ký thành công!",
          showConfirmButton: false,
          timer: 1000, 
        }).then(() => {
          navigate("/login");
        });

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
          Create account
        </h1>

        <form onSubmit={handleSubmit}>
          <div style={{ textAlign: "left", marginBottom: "15px" }}>
            <label style={{ fontSize: "14px", fontWeight: "500" }}>
              Your email
            </label>
            <input
              type="email"
              placeholder="name@company.com"
              name='email'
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
              name='password'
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
                Confirm password
                </label>
                <input
                type="password"
                name='confirmPassWord'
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
            Create an account
          </button>
        </form>

        <p style={{ fontSize: "14px", marginTop: "15px" }}>
            Already have an account?{" "}
            <NavLink to={"/login"}>Login here</NavLink>
        </p>
      </div>
    </div>
  )
}
