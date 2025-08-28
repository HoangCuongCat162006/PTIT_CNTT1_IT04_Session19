import { useState, useEffect } from "react";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({ name: "", email: "" });
  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    const newErrors = { name: "", email: "" };

    if (!name.trim()) {
      newErrors.name = "Trường này là bắt buộc";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = "Trường này là bắt buộc";
    } else if (!emailRegex.test(email)) {
      newErrors.email = "Email không hợp lệ";
    }

    setErrors(newErrors);
    setIsValid(!newErrors.name && !newErrors.email);
  }, [name, email]);

  const handleSubmit = (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    if (isValid) {
      alert("Gửi thành công!");
      setName("");
      setEmail("");
    }
  };

  return (
    <div>
        <h3>Bài 4</h3>

    <div style={{ maxWidth: "350px", margin: "20px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "10px" }}>
      <h2>Đăng ký thông tin</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <label>Họ tên</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nhập họ tên"
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
          {errors.name && <p style={{ color: "red", fontSize: "13px" }}>{errors.name}</p>}
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@gmail.com"
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
          {errors.email && <p style={{ color: "red", fontSize: "13px" }}>{errors.email}</p>}
        </div>

        <button
          type="submit"
          disabled={!isValid}
          style={{
            width: "100%",
            padding: "10px",
            background: "#007bff" ,
            color: "white",
            border: "none",
            cursor: isValid ? "pointer" : "not-allowed",
          }}
        >
          Gửi
        </button>
      </form>
          </div>
    </div>
  );
};

export default Register;
