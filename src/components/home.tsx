import { AuthProvider, useAuth } from "@/context/AuthContext";
import LoginScreen from "./pos/LoginScreen";
import Dashboard from "./pos/Dashboard";

const AppContent = () => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Dashboard /> : <LoginScreen />;
};

function Home() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default Home;
