import { IsIn } from 'class-validator';
import { Role } from '@prisma/client';

export class UpdateUserRoleDto {
  @IsIn([Role.USER, Role.ADMIN])
  role: Role;
}