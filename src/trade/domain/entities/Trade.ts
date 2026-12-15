import { TradeStatus } from "../enum/TradeStatus";
import { TradeCurrency } from "../enum/TradeCurrency";

export class Trade {

    constructor(
        public readonly id: number,
        public readonly senderId: number,
        public readonly recivedId: number,
        public status: TradeStatus,
        public cashOffered: number,
        public cashRequested: number | null,
        public currency: TradeCurrency,
        public notes: string | null,
        public readonly createdAt: Date = new Date(),
        public updatedAt: Date = new Date(),
    )
    {}

    updateAt() : void {
        this.updatedAt = new Date();
    }
}