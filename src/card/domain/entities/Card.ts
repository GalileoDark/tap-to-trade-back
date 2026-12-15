export class Card {
    constructor(
        public readonly id: number,
        public readonly scryfallId: number,
        public readonly name: string,
        public setCode: string,
        public collectorNumber: string,
        public rarity: string,
        public imageUrlSmall : string,
        public imageUrlNormal : string,
        public readonly createdAt : Date = new Date()
    ) {}

}