export function validateName(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return "Full name is required.";
  if (trimmed.length < 2) return "Full name must be at least 2 characters.";
  if (trimmed.length > 50) return "Full name must be 50 characters or less.";
  if (!/^[\p{L}\s'.-]+$/u.test(trimmed))
    return "Full name can only contain letters, spaces, apostrophes, hyphens, and dots.";
  return "";
}

export function validateEmail(email: string): string {
  const trimmed = email.trim();
  if (!trimmed) return "Email address is required.";
  if (trimmed.length > 254) return "Email address is too long.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed))
    return "Please enter a valid email address.";
  return "";
}

export function validateRegisterPassword(password: string): string {
  if (!password) return "Password is required.";
  if (password.length < 8) return "Password must be at least 8 characters.";
  if (password.length > 64) return "Password must be 64 characters or less.";
  if (password.includes(" ")) return "Password cannot contain spaces.";
  if (!/[a-z]/.test(password)) return "Password must include a lowercase letter.";
  if (!/[A-Z]/.test(password)) return "Password must include an uppercase letter.";
  if (!/[0-9]/.test(password)) return "Password must include a number.";
  if (!/[^a-zA-Z0-9]/.test(password)) return "Password must include a special character.";
  return "";
}