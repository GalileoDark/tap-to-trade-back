import {UserCardType} from "../enum/UserCardsType";
import {UserCardsCondition} from "../enum/UserCardsCondition";
import {UserCardsLanguage} from "../enum/UserCardsLanguage";

export class UserCards {

    constructor(
        public readonly id: number,
        public readonly userId: number,
        public readonly cardId: number,
        public type : UserCardType,
        public quantity : number,
        public isForTrade : boolean,
        public condition : UserCardsCondition | null,
        public isFoil : boolean = false,
        public language : UserCardsLanguage =  UserCardsLanguage.EN,
        public readonly createdAt : Date = new Date(),
        public updatedAt : Date = new Date()
    ) {}

    updateAt() : void {
        this.updatedAt = new Date();
    }

}