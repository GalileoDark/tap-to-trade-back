export class User {

    constructor(
        public readonly id: number,
        public _user_name: string,
        public _email: string,
        public profile_image:string,
        public _active: boolean,
        public _bio: string,
        public location: string,
        public readonly created_at: Date,
        public updated_at: Date
    ) {
        this.id = id;
        this._user_name = _user_name;
        this._email = _email;
        this.profile_image = profile_image;
        this._active = _active;
        this._bio = _bio;
        this.location = location;
        this.created_at = new Date();
        this.updated_at = updated_at;
    }


    func

    set active() {
        this._active = !this._active;
    }
}