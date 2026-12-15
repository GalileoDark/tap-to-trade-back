export class TradeItem {

    constructor(
        public readonly id: number,
        public readonly tradeId: number,
        public readonly userCardId: number,
        public readonly offeredByUserId : number,
        public quantity : number = 1
    ){}



}