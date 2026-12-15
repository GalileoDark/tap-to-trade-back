export class User {

    constructor(
        public readonly id: number,
        public userName: string,
        public email: string,
        public profileImage:string | null,
        public active: boolean,
        public bio: string | null,
        public location: string | null,
        public readonly createdAt: Date = new Date(),
        public updatedAt: Date = new Date()
    ) {}

    changeActiveStatus(): void {
        this.active = !this.active;
        this.updateAt();
    }

    updateAt(): void{
        this.updatedAt = new Date();
    }

}