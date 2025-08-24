class User {
  public email: string;
  private name: string;
  readonly city: string = 'Egypt';
  constructor(email: string, name: string) {
    this.email = email;
    this.name = name;
  }
}

const hitesh = new User('z@z', 'zeyad');

//console.log(hitesh.name); //error because name is private
//another easy way for declaring classes
class MyUser {
  protected _courseCount = 1;
  readonly city: string = 'Egypt';
  constructor(
    public email: string,
    public name: string,
    private userId: string,
  ) {}
  private deleteToken() {
    console.log('token deleted');
  }
  get getAppleEmail(): string {
    return `apple${this.email}`;
  }
  get courseCount(): number {
    return this._courseCount;
  }
  set courseCount(courseNum) {
    if (courseNum <= 1) {
      throw new Error('Cours count should be more than 1');
    }
    this._courseCount = courseNum;
  }
}

class SubUser extends MyUser {
  isFamily: boolean = true;
  constructor(
    public email: string,
    public name: string,
    userId: string,
  ) {
    super(email, name, userId);
  }
  changeCourseCount(courseNum: number) {
    this._courseCount = courseNum;
  }
}
