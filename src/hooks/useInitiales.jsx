export const useInitiales = ({ firstName, lastName }) => {
    return () => {
        const firstInitial = firstName.trim().charAt(0);
        const lastInitial = lastName ? lastName.trim().charAt(0) : "";

        return `${firstInitial}${lastInitial}`.toUpperCase();
    };
};