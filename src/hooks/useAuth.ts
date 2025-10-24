import { useDispatch, useSelector } from 'react-redux';
import { useLoginMutation, useLogoutMutation } from '../store/api/authApi';
import { setCredentials, logout as logoutAction } from '../store/slices/authSlice';
import { type AppDispatch, type RootState } from '../store';

export const useAuth = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { user, token, isAuthenticated } = useSelector((state: RootState) => state.auth);

    const [loginApi, { isLoading: loginLoading }] = useLoginMutation();
    const [logoutApi] = useLogoutMutation();

    const login = async (username: string, password: string) => {
        try {
            const response = await loginApi({ username, password }).unwrap();
            dispatch(setCredentials(response));
            return { success: true };
        } catch (error: any) {
            return {
                success: false,
                error: error.data?.message || 'Login failed',
            };
        }
    };

    const logout = async () => {
        try {
            await logoutApi().unwrap();
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            dispatch(logoutAction());
        }
    };

    return {
        user,
        token,
        isAuthenticated,
        login,
        logout,
        loginLoading,
    };
};