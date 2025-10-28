import React, { useState } from "react";
import { Form, Input, Button, Card, Checkbox } from "antd";
import { Snackbar, Alert } from "@mui/material";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

const LoginForm = () => {
  const [form] = Form.useForm();
  const [open, setOpen] = useState(false);
  const [alertData, setAlertData] = useState({ type: "success", message: "" });

  const onFinish = (values) => {
    console.log("✅ Login Success:", values);
    setAlertData({ type: "success", message: "Login successful!" });
    setOpen(true);
  };

  const onFinishFailed = () => {
    setAlertData({ type: "error", message: "Please fill all required fields!" });
    setOpen(true);
  };

  const handleGoogleSignIn = () => {
    setAlertData({ type: "info", message: "Google Sign In coming soon!" });
    setOpen(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#181818] text-white p-3">
      <Card className="w-full max-w-sm rounded-2xl shadow-lg border border-[#0cd8f3c4]/30 bg-[#202020] p-5">
        {/* Header */}
        <div className="mb-4 text-center">
          <h1 className="text-2xl font-bold text-[#0cd8f3c4] mb-1">
            Welcome Back
          </h1>
          <p className="text-gray-400 text-xs">Log in to your account</p>
        </div>

        {/* Form */}
        <Form
          form={form}
          name="login"
          layout="vertical"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
          initialValues={{ remember: true }}
        >
          {/* Email */}
          <Form.Item
            label={<span className="text-gray-300 text-xs">Email Address</span>}
            name="email"
            rules={[
              { required: true, message: "Please input your email!" },
              { type: "email", message: "Please enter a valid email!" },
            ]}
            className="mb-3"
          >
            <Input
              prefix={<FaEnvelope className="text-[#0cd8f3c4]" />}
              type="email"
              placeholder="you@example.com"
              className="h-9 rounded-md text-sm bg-[#2a2a2a] border-none text-white placeholder-gray-400"
            />
          </Form.Item>

          {/* Password */}
          <Form.Item
            label={<span className="text-gray-300 text-xs">Password</span>}
            name="password"
            rules={[{ required: true, message: "Please input your password!" }]}
            className="mb-3"
          >
            <Input.Password
              prefix={<FaLock className="text-[#0cd8f3c4]" />}
              placeholder="Enter your password"
              className="h-9 rounded-md text-sm bg-[#2a2a2a] border-none text-white placeholder-gray-400"
              iconRender={(visible) =>
                visible ? (
                  <FaEye className="text-[#0cd8f3c4]" />
                ) : (
                  <FaEyeSlash className="text-[#0cd8f3c4]" />
                )
              }
            />
          </Form.Item>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between mb-3">
            <Form.Item name="remember" valuePropName="checked" className="mb-0">
              <Checkbox className="text-xs text-gray-400">Remember me</Checkbox>
            </Form.Item>
            <a href="#" className="text-xs text-[#0cd8f3c4] hover:underline">
              Forgot password?
            </a>
          </div>

          {/* Submit Button */}
          <Form.Item className="mb-0">
            <Button
              type="primary"
              htmlType="submit"
              className="w-full h-9 font-semibold rounded-md text-sm border-none"
              style={{
                background: "#0cd8f3c4",
                color: "#000",
                transition: "0.3s",
              }}
              onMouseEnter={(e) =>
                (e.target.style.background = "rgba(12,216,243,0.9)")
              }
              onMouseLeave={(e) => (e.target.style.background = "#0cd8f3c4")}
            >
              Log In
            </Button>
          </Form.Item>
        </Form>

        {/* Divider */}
        <div className="flex items-center gap-2 my-4">
          <div className="h-px bg-[#0cd8f3c4]/20 flex-1"></div>
          <span className="text-gray-500 text-[10px] uppercase">
            Or continue with
          </span>
          <div className="h-px bg-[#0cd8f3c4]/20 flex-1"></div>
        </div>

        {/* Google Sign In */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          className="w-full h-9 flex items-center justify-center gap-2 rounded-md bg-[#2a2a2a] hover:bg-[#333] border border-[#0cd8f3c4]/30 text-gray-200 transition-all"
        >
          <FcGoogle className="text-lg" />
          <span className="text-xs font-medium">Continue with Google</span>
        </button>

        {/* Footer */}
        <div className="text-center mt-3">
          <p className="text-gray-400 text-xs">
            Don’t have an account?{" "}
            <a href="#" className="text-[#0cd8f3c4] font-semibold hover:underline">
              Sign up
            </a>
          </p>
        </div>
      </Card>

      {/* Snackbar */}
      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={() => setOpen(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          severity={alertData.type}
          onClose={() => setOpen(false)}
          variant="filled"
          sx={{
            background: "#0cd8f3c4",
            color: "#000",
            fontWeight: 600,
            borderRadius: "8px",
            minWidth: "300px",
          }}
        >
          {alertData.message}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default LoginForm;
