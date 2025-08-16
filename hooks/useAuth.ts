import { useUserStore } from "@/store/userStore";
import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { email, accessToken } = useUserStore();

  useEffect(() => {
    const validateToken = () => {
      if (!accessToken) {
        setIsAuthenticated(false);
        setIsLoading(false);
        return;
      }

      try {
        const decodedToken = jwtDecode(accessToken);
        const currentTime = Date.now() / 1000;
        
        // Check if token has expiration and if it's still valid
        if (decodedToken.exp && decodedToken.exp > currentTime) {
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
          // Optionally clear the invalid token from store
          // clearUser(); // You might want to add this method to your store
        }
      } catch (error) {
        console.error("Invalid token:", error);
        setIsAuthenticated(false);
        // Clear invalid token from store
      }
      
      setIsLoading(false);
    };

    // Add a small delay to ensure Zustand has loaded from localStorage
    const timeoutId = setTimeout(validateToken, 100);
    
    // Cleanup timeout on unmount or dependency change
    return () => clearTimeout(timeoutId);
  }, [accessToken]); // Only depend on accessToken directly

  return { 
    isAuthenticated, 
    isLoading, 
    user: { email, accessToken }
  };
};