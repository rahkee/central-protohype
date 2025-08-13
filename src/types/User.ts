export interface User {
  id: number;
  firstName: string;
  lastName: string;
  role: 'Guardian' | 'Teacher' | 'Student' | 'Admin';
  email: string;
}

export interface UserDatabase {
  users: User[];
}
