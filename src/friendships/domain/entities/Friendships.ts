import {FriendshipStatus} from "../enum/FriendshipsStatus";

export class Friendships {

    constructor(
        public readonly id: number,
        public readonly userId : number,
        public readonly friendId : number,
        public status : FriendshipStatus = FriendshipStatus.PENDING,
        public readonly createdAt : Date = new Date(),
        public updatedAt : Date = new Date()
    ){}

    updateAt() : void {
        this.updatedAt = new Date();
    }

}