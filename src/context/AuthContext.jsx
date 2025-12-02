import { createContext, useContext, useState } from "react";
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const savedUsers = JSON.parse(localStorage.getItem("users")) || [];
  const savedCurrent = JSON.parse(localStorage.getItem("currentUser")) || null;

  const [registeredUsers, setRegisteredUsers] = useState(savedUsers);
  const [currentUser, setCurrentUser] = useState(savedCurrent);

  const saveUsers = (users) => {
    localStorage.setItem("users", JSON.stringify(users));
  };

  const saveCurrentUser = (user) => {
    localStorage.setItem("currentUser", JSON.stringify(user));
  };

  const signUp = (name, email, password) => {
    const existingUser = registeredUsers.find((u) => u.email === email);
    if (existingUser) {
      return { success: false, message: "Email already in use." };
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
    };

    const addUser = [...registeredUsers, newUser];
    setRegisteredUsers(addUser);
    saveUsers(addUser);

    const userWithoutPass = { id: newUser.id, name, email };
    setCurrentUser(userWithoutPass);
    saveCurrentUser(userWithoutPass);

    return { success: true, message: "Sign up successful." };
  };

  const signIn = (email, password) => {
    const user = registeredUsers.find((u) => u.email === email);
    if (!user) {
      return { success: false, message: "User not found." };
    }
    if (user.password !== password) {
      return { success: false, message: "Invalid password." };
    }

    const userWithoutPass = { id: user.id, name: user.name, email: user.email };
    setCurrentUser(userWithoutPass);
    saveCurrentUser(userWithoutPass);

    return { success: true, message: "Sign in successful." };
  };

  const signOut = () => {
    setCurrentUser(null);
    localStorage.removeItem("currentUser");
  };

  return (
    <AuthContext.Provider value={{ currentUser, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
