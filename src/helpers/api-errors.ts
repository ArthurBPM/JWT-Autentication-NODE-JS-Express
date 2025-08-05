export class ApiErrors extends Error{
    public readonly statusCode: number
    constructor(message: string, statusCode: number) {
        super(message);
        this.name = "Error On API";
        this.statusCode = statusCode
    }
}