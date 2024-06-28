export interface IUser {
  id: number;
  email: string;
  password: string;
  activationLink: string;
  isActivated: boolean;
}
