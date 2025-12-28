class BaseError extends Error {
  public statusCode: number;
  constructor(statusCode: number, message: string, name?: string) {
    super(message);
    this.name = name || 'BaseError';
    this.message = message;
    this.statusCode = statusCode;
  }
}

export default BaseError;
