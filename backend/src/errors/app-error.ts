export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly issues: ReadonlyArray<{ path: string; message: string }>;

  public constructor(
    message: string,
    statusCode = 400,
    code = 'BAD_REQUEST',
    issues: ReadonlyArray<{ path: string; message: string }> = [],
  ) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.code = code;
    this.issues = issues;
  }
}

