export class notFound extends Error {
  constructor() {
    super("not found", { cause: 404 });
  }
}
export class unAuthoraized extends Error {
  constructor() {
    super("not authorized", { cause: 401 });
  }
}
