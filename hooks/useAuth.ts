import { useAppSelector } from "@/store/hooks";

export const useAuth = () => {
  const { user, accessToken, isAuthenticated, isLoading, error } = useAppSelector((state) => state.auth);

  return { 
    isAuthenticated, 
    isLoading, 
    user,
    accessToken,
    error
  };
};