// new ErrorCustom() ==> with out any argument
// new ErrorCustom("test") ==> message argument
// new ErrorCustom("test", { type: "test type" }) ==> message + custom state argument

type CustomErrors = {
  statusCode?: number;
  name?: string;
  type?: string;
  payload?: Record<string, any>;
};

// my custom error with default value
export class ErrorCustom extends Error {
  statusCode: number;
  type: string;
  payload: Record<string, string> | any[];

  constructor(
    message = "something went wrong",
    {
      statusCode = 400,
      name = "customError",
      type = "",
      payload = {},
    }: CustomErrors = {},
  ) {
    super(message);
    this.name = name;
    this.statusCode = statusCode;
    this.type = type;
    this.payload = payload;

    Error.captureStackTrace(this, this.constructor);
  }

  toJSON() {
    return {
      name: this.name,
      message: this.message,
      statusCode: this.statusCode,
      type: this.type,
      payload: this.payload,
    };
  }
}

export function isCustomError(error: unknown): error is ErrorCustom {
  return error instanceof ErrorCustom;
}
