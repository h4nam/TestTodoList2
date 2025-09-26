import { useState } from "react";
import { Input, Button, List, message } from "antd";
import { getCurrentUser, updateTodos, logoutUser } from "../utils/auth";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const user = getCurrentUser();
  const navigate = useNavigate();
  const [todos, setTodos] = useState(user?.todos || []);
  const [task, setTask] = useState("");

  const addTodo = () => {
    if (!task.trim()) return message.error("Nhập công việc!");
    const newTodos = [...todos, task];
    setTodos(newTodos);
    updateTodos(user.email, newTodos);
    setTask("");
  };

  const removeTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
    updateTodos(user.email, newTodos);
  };

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  return (
    <div style={{ maxWidth: 500, margin: "50px auto" }}>
      <h2>Xin chào {user?.email}</h2>
      <div style={{ display: "flex", gap: 8 }}>
        <Input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Nhập công việc"
        />
        <Button type="primary" onClick={addTodo}>
          Thêm
        </Button>
      </div>

      <List
        style={{ marginTop: 20 }}
        variant="bordered"
        dataSource={todos}
        renderItem={(item, index) => (
          <List.Item
            actions={[
              <Button danger onClick={() => removeTodo(index)}>
                Xóa
              </Button>,
            ]}
          >
            {item}
          </List.Item>
        )}
      />

      <Button danger style={{ marginTop: 20 }} onClick={handleLogout}>
        Đăng xuất
      </Button>
    </div>
  );
}
