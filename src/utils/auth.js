// CORRECTED: Use a named import with curly braces
import { jwtDecode } from 'jwt-decode';

export const getCurrentUser = () => {
    try {
        const token = localStorage.getItem('token');
        if (token) {
            const decoded = jwtDecode(token);
            return decoded.sub;
        }
        return null;
    } catch (error) {
        console.error("Failed to decode token:", error);
        return null;
    }
};

export const logout = (navigate) => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/');
};