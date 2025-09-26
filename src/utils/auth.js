export const registerUser = (email, password) => {
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  if (users.find((u) => u.email === email)) {
    return { success: false, message: "Email đã tồn tại" };
  }
  users.push({ email, password, todos: [] });
  localStorage.setItem("users", JSON.stringify(users));
  return { success: true };
};

export const loginUser = (email, password) => {
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const user = users.find((u) => u.email === email && u.password === password);
  if (user) {
    localStorage.setItem("currentUser", JSON.stringify(user));
    return { success: true };
  }
  return { success: false, message: "Sai email hoặc mật khẩu" };
};

export const logoutUser = () => {
  localStorage.removeItem("currentUser");
};

export const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem("currentUser"));
};

export const updateTodos = (email, todos) => {
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const index = users.findIndex((u) => u.email === email);
  if (index !== -1) {
    users[index].todos = todos;
    localStorage.setItem("users", JSON.stringify(users));
    if (getCurrentUser()?.email === email) {
      localStorage.setItem(
        "currentUser",
        JSON.stringify({ ...users[index] })
      );
    }
  }
};
