import { useState } from "react";
import { Input, Button, Form, message } from "antd";
import { registerUser } from "../utils/auth";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onFinish = (values) => {
    setLoading(true);

    if (values.password !== values.confirmPassword) {
      message.error("Mật khẩu xác nhận không khớp!");
      setLoading(false);
      return;
    }

    const success = registerUser(values.email, values.password);
    if (success) {
      message.success("Đăng ký thành công! Hãy đăng nhập.");
      navigate("/login");
    } else {
      message.error("Email đã tồn tại!");
    }

    setLoading(false);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
      <div style={{ width: 400, background: "#fff", padding: 32, borderRadius: 8, boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
        <h2 style={{ textAlign: "center", marginBottom: 24 }}>Đăng ký</h2>
        <Form onFinish={onFinish}>
        <Form.Item
          name="email"
          rules={[
            { required: true, message: "Nhập email!" },
            { type: "email", message: "Email không hợp lệ!" },
          ]}
        >
          <Input placeholder="Email" />
        </Form.Item>

        <Form.Item
          name="password"
          rules={[
            { required: true, message: "Nhập mật khẩu!" },
            { min: 6, message: "Mật khẩu ít nhất 6 ký tự!" },
          ]}
        >
          <Input.Password placeholder="Mật khẩu" />
        </Form.Item>

        {/* Thêm confirm password */}
        <Form.Item
          name="confirmPassword"
          rules={[{ required: true, message: "Xác nhận mật khẩu!" }]}
        >
          <Input.Password placeholder="Xác nhận mật khẩu" />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" block loading={loading}>
            Đăng ký
          </Button>
        </Form.Item>
        </Form>
        <p style={{ textAlign: "center", marginTop: 16 }}>
          Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
        </p>
      </div>
    </div>
  );
}
