import { AuthService } from './auth.service';
import { LoginDto, RegisterDto, AuthResponseDto } from '../../dto/auth.dto';
import { User } from '../../entities/user.entity';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(loginDto: LoginDto): Promise<AuthResponseDto>;
    register(registerDto: RegisterDto): Promise<AuthResponseDto>;
    refresh(user: User): Promise<AuthResponseDto>;
    getProfile(user: User): Promise<User>;
}
