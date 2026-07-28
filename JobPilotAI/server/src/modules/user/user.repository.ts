import { BaseRepository } from "@/shared/core/BaseRepository";
import { IUser, User } from "./models/user.model";

class UserRepository extends BaseRepository<any> {

    constructor() {
        super(User);
    }

}

export default new UserRepository();