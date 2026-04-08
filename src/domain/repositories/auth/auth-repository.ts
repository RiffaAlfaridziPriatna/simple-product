import { AuthSession } from "@/domain/entities/auth-session";

export interface AuthRepository {
  login(username: string, password: string): Promise<AuthSession>;
}
