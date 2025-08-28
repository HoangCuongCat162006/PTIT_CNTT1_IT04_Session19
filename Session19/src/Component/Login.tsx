import { useReducer, useState } from "react";

interface State {
  loading: boolean;
  error: string | null;
  success: boolean;
}

type Action =
  | { type: "LOGIN_START" }
  | { type: "LOGIN_SUCCESS" }
  | { type: "LOGIN_ERROR"; payload: string };

const initialState: State = {
  loading: false,
  error: null,
  success: false,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "LOGIN_START":
      return { loading: true, error: null, success: false };
    case "LOGIN_SUCCESS":
      return { loading: false, error: null, success: true };
    case "LOGIN_ERROR":
      return { loading: false, error: action.payload, success: false };
    default:
      return state;
  }
}

export default function Login() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    dispatch({ type: "LOGIN_START" });

    setTimeout(() => {
      if (username === "admin" && password === "123") {
        dispatch({ type: "LOGIN_SUCCESS" });
      } else {
        dispatch({ type: "LOGIN_ERROR", payload: "Tên đăng nhập hoặc mật khẩu sai!" });
      }
    }, 1500);
  };

  return (
    <div>
        <h3>Bài 8</h3>
    <div style={{ width: 300, margin: "100px auto", padding: 20, border: "1px solid #ccc", borderRadius: 10 }}>
      <h2> Đăng nhập</h2>
      <input
        type="text"
        placeholder="Tên người dùng"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{ display: "block", marginBottom: 10, width: "100%", padding: 8 }}
      />
      <input
        type="password"
        placeholder="Mật khẩu"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ display: "block", marginBottom: 10, width: "100%", padding: 8 }}
      />
      <button onClick={handleLogin} style={{ width: "100%", padding: 10, background: "blue", color: "white" }}>
        Đăng nhập
      </button>

      {state.loading && <p> Đang đăng nhập...</p>}
      {state.success && <p style={{ color: "green" }}>Đăng nhập thành công</p>}
      {state.error && <p style={{ color: "red" }}> {state.error}</p>}
    </div>
    </div>
  );
}
