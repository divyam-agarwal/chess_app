export class User {
    private _id: String;
    private googleId: String;
    private email: String;
    private name: String;

    constructor(googleId: String, email: String, name: String) {
        this._id = crypto.randomUUID();
        this.googleId = googleId;
        this.email = email;
        this.name = name;
    }

    public static createUser(googleId: String, email: String, name: String){
        return new User(googleId, email, name);
    }

    public static async getUser(email: String): Promise<User | null> {
        // Simulate database lookup
        return null;
    }
}