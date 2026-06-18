export interface ApiIssue {
  readonly path: string;
  readonly message: string;
}

export interface ApiErrorPayload {
  readonly message: string;
  readonly issues?: readonly ApiIssue[];
}

export interface JwtPayload {
  readonly sub: string;
  readonly email: string;
  readonly isAdmin: boolean;
}

export interface AuthenticatedUser {
  readonly id: string;
  readonly email: string;
  readonly isAdmin: boolean;
}

