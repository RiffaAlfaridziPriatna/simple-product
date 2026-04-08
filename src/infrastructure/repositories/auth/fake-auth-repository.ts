import { AuthSession } from "@/domain/entities/auth-session";
import { AuthRepository } from "@/domain/repositories/auth/auth-repository";

const MOCK_USERNAME = "demo";
const MOCK_PASSWORD = "demo123";

export class FakeAuthRepository implements AuthRepository {
  async login(username: string, password: string): Promise<AuthSession> {
    const isCredentialValid = username === MOCK_USERNAME && password === MOCK_PASSWORD;

    if (!isCredentialValid) {
      throw new Error("Invalid username or password");
    }

    return new AuthSession("mock-access-token", "mock-refresh-token");
  }
}
