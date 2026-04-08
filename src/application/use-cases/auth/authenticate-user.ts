import { LoginRequestDto } from "@/application/dto/auth/login-request-dto";
import { AuthSession } from "@/domain/entities/auth-session";
import { AuthRepository } from "@/domain/repositories/auth/auth-repository";

export class AuthenticateUserUseCase {
  constructor(private readonly authRepository: AuthRepository) {}

  execute(loginRequest: LoginRequestDto): Promise<AuthSession> {
    return this.authRepository.login(loginRequest.username, loginRequest.password);
  }
}
