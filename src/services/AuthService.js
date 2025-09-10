import { toast } from "react-toastify";

// In-memory "user database" for demo (does not persist after refresh)
let demoUsers = [
  { email: "demo@example.com", password: "demo", displayName: "Demo User", uid: "1" }
];

// SIGN IN FUNCTION
export const signIn = async ({ email, password }) => {
  const user = demoUsers.find(
    u => u.email === email && u.password === password
  );
  if (user) {
    toast.success("Logged in successfully.");
    return user;
  } else {
    toast.error("Invalid credentials. Please use demo@example.com / demo.");
    return null;
  }
};

// SIGN UP FUNCTION
export const signUp = async ({ name, email, password }) => {
  const exists = demoUsers.find(u => u.email === email);
  if (exists) {
    toast.error("This email is already registered.");
    return null;
  }
  const newUser = {
    email,
    password,
    displayName: name,
    uid: Date.now().toString()
  };
  demoUsers.push(newUser);
  toast.success("Account created successfully!");
  return newUser;
};

// SIGN OUT FUNCTION
export const logOut = async () => {
  toast.success("Logged out successfully!");
  return true;
};
