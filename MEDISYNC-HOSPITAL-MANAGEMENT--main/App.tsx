import React, {
  useState,
  createContext,
  useContext,
  useMemo,
  useCallback,
  useEffect,
} from "react";
import {
  HashRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import type { User, Role } from "./types";

import LoginPage from "./components/LoginPage";
import PatientDashboard from "./components/dashboards/PatientDashboard";
import DoctorDashboard from "./components/dashboards/DoctorDashboard";
import AdminDashboard from "./components/dashboards/AdminDashboard";

const API_BASE_URL = "http://localhost:5002/api"; // Changed port to 5002

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (credentials: { email: string; password?: string }) => Promise<void>;
  logout: () => void;
  loading: boolean;
  api: {
    get: (endpoint: string) => Promise<any>;
    post: (endpoint: string, body: any) => Promise<any>;
    put: (endpoint: string, body: any) => Promise<any>;
  };
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

// A helper function to parse the JWT
const parseJwt = (token: string): User | null => {
  try {
    return JSON.parse(atob(token.split(".")[1])).user;
  } catch (e) {
    return null;
  }
};

const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem("token")
  );
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (token) {
      const userData = parseJwt(token);
      setUser(userData);
    }
    setLoading(false);
  }, [token]);

  const login = useCallback(
    async (credentials: { email: string; password?: string }) => {
      setLoading(true);
      // Use provided credentials, with a default password for the demo
      const loginCredentials = {
        email: credentials.email,
        password: credentials.password || "password123",
      };

      try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(loginCredentials),
        });
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || "Failed to login");
        }
        const { token: receivedToken } = data;
        localStorage.setItem("token", receivedToken);
        setToken(receivedToken);
        const userData = parseJwt(receivedToken);
        setUser(userData);
      } catch (error) {
        console.error("Login failed:", error);
        // Handle error display to user in a real app
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
  }, []);

  const api = useMemo(() => {
    const request = async (endpoint: string, method: string, body?: any) => {
      const headers: HeadersInit = {
        "Content-Type": "application/json",
      };
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }
      const options: RequestInit = {
        method,
        headers,
      };
      if (body) {
        options.body = JSON.stringify(body);
      }
      const response = await fetch(`${API_BASE_URL}${endpoint}`, options);

      // Add a check for the content type to provide a better error message
      const contentType = response.headers.get("content-type");
      if (
        !response.ok ||
        !contentType ||
        !contentType.includes("application/json")
      ) {
        if (!response.ok) {
          // Try to parse error json if possible, otherwise throw generic error
          try {
            const errorData = await response.json();
            throw new Error(
              errorData.message || `HTTP error! status: ${response.status}`
            );
          } catch (e) {
            throw new Error(
              `API request failed with status ${response.status}. Expected JSON response but received ${contentType}. Is the backend server running at ${API_BASE_URL}?`
            );
          }
        }
        // This case handles 200 OK responses that are not JSON
        throw new Error(
          `Expected JSON response but received ${contentType}. Is the backend server running and accessible at ${API_BASE_URL}?`
        );
      }

      return response.json();
    };

    return {
      get: (endpoint: string) => request(endpoint, "GET"),
      post: (endpoint: string, body: any) => request(endpoint, "POST", body),
      put: (endpoint: string, body: any) => request(endpoint, "PUT", body),
    };
  }, [token]);

  const value = useMemo(
    () => ({ user, token, login, logout, loading, api }),
    [user, token, login, logout, loading, api]
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600">Loading...</p>
      </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

const ProtectedRoute: React.FC<{ children: React.ReactNode; role: Role }> = ({
  children,
  role,
}) => {
  const { user, loading } = useAuth(); // Add loading state
  const location = useLocation();

  if (loading) {
    // While checking for auth, show a loading state
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600">Authenticating...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  if (user.role !== role) {
    return <Navigate to={`/${user.role}`} replace />;
  }

  return <>{children}</>;
};

function App() {
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route
            path="/patient/*"
            element={
              <ProtectedRoute role="patient">
                <PatientDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/doctor/*"
            element={
              <ProtectedRoute role="doctor">
                <DoctorDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </HashRouter>
    </AuthProvider>
  );
}

export default App;
