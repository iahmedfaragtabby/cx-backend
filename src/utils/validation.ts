// ✅ VALIDATION UTILITIES - Simple functions to validate inputs

export const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

export const isValidName = (name: string): boolean => {
    return name.trim().length >= 2 && name.trim().length <= 50;
};

export const isValidId = (id: string): boolean => {
    return !isNaN(Number(id)) && Number(id) > 0;
};

export const sanitizeString = (str: string): string => {
    return str.trim();
};
