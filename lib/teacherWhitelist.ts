// Teacher whitelist configuration
// Add LINE User IDs of authorized teachers here

export const TEACHER_WHITELIST: string[] = [
  // Add your LINE User ID here after first login
  // Example: 'U1234567890abcdef1234567890abcdef'
];

// Check if a LINE User ID is a teacher
export function isTeacher(lineUserId: string): boolean {
  return TEACHER_WHITELIST.includes(lineUserId);
}

// User roles
export type UserRole = 'teacher' | 'member';

// Get user role based on LINE User ID
export function getUserRole(lineUserId: string): UserRole {
  return isTeacher(lineUserId) ? 'teacher' : 'member';
}
