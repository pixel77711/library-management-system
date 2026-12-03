
import { SetMetadata } from '@nestjs/common';

export const ROLES_KEY = 'roles';

export enum Role {
  ADMIN = 'ADMIN',
  MEMBER = 'MEMBER',
}

export const Roles = (...roles: Role[]) =>
  SetMetadata(ROLES_KEY, roles);
