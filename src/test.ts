export const test = () => {
    // const name:string = "mike"; //string
    // const age:number = 30; // number
    // const isStudent:boolean = false; // boolean
    // const hobbies:string[] = ["reading", "gaming", "coding"]; // array of strings
    // const address:object = { // object
    //     street: "123 Main St",
    //     city: "Los Angeles",
    //     state: "CA"
    // };
    // const today:Date = new Date(); // Date
    // const none:null = null; // null
    // const notDefined:undefined = undefined; // undefined
    // const ranom:any = "hello"; // any（なんでもOK）
    // const gender: "male" | "female" = "male"; // union type（指定した値だけOK）
    // const value: string | number | null = 42; // union type（stringかnumberだけOK）

    // // 引数に文字列の配列を受け取り、その中身の順番を逆にして返す関数
    // // 例: ["a", "b", "c"] => ["c", "b", "a"]
    // // ？はオプション引数のため指定しなくても良い
    // const reverseArray = (arr: string[], hasTom?:boolean): string[] => {
    //     const reversedArray: string[] = [];
    //     let index: number = arr.length - 1;

    //     while (index >= 0) {
    //         reversedArray.push(arr[index]);
    //         index--;
    //     }

    //     if(hasTom) {
    //         reversedArray.push("Tom");
    //     }

    //     return reversedArray;
    // };
    // console.log("Reversed Array:", reverseArray(["a", "b", "c"]));
    // console.log("Reversed Array:", reverseArray(["a", "b", "c"], true));

    // const user = {
    //     userId: 1,
    //     name: "Mike",
    //     age: 30,
    //     email: "mike@gmail.com",
    //     isActive: true,
    // }

    // // インターフェースの定義
    // interface UserProps {
    //     userId: number;
    //     name: string;
    //     age: number;
    //     email?: string; // オプションプロパティのため必須ではない
    //     isActive: boolean;
    // }
    // // インターフェースの拡張
    // interface AdminUserProps extends UserProps {
    //     role: string; // "admin", "leader", "manager"など
    // }

    // // インターフェースに似たものでタイプがある
    // type UserProps = {
    //     userId: number;
    //     name: string;
    //     age: number;
    //     email?: string; // オプションプロパティのため必須ではない
    //     isActive: boolean;
    // }
    // // タイプの拡張
    // type AdminUserProps = UserProps & {
    //     role: string; // "admin", "leader", "manager"など
    // }

    // // インターフェースを使った関数の定義
    // const createAccount = (accountInfo: UserProps) => {
    //     // 省略
    // }

    // createAccount({
    //     userId: 1, // "1"はstring型なのでエラーになる
    //     name: "Mike",
    //     age: 30,
    //     email: "mike@gmail.com",
    //     isActive: true,
    // })

    // // クラスの定義
    // class User {
    //     userId: number;
    //     name: string;
    //     age: number;

    //     constructor(userId: number, name: string, age: number) {
    //         this.userId = userId;
    //         this.name = name;
    //         this.age = age;
    //     }

    //     // publicメソッドは外部からもアクセス可能
    //     // privateメソッドはクラス内でのみアクセス可能
    //     // protectedメソッドはクラス内とサブクラスでアクセス可能
    //     public getUserInfo(): string {
    //         return `ID: ${this.userId}, Name: ${this.name}, Age: ${this.age}`;
    //     }

    //     // staticメソッドはインスタンス化しなくてもクラスから直接呼び出せる
    //     // voidはreturnしないことを示す
    //     static sayHelloWorld(): void {
    //         console.log("Hello, World!");
    //         // return
    //     }
    // }
    // // インスタンスの作成
    // const user1 = new User(1, "Mike", 30);
    // user1.getUserInfo();
    // // staticメソッドの呼び出し
    // User.sayHelloWorld();


    // // クラスの継承
    // class AdminUser extends User {
    //     role: string;

    //     constructor(userId: number, name: string, age: number, role: string) {
    //         super(userId, name, age);
    //         this.role = role;
    //     }

    //     public getAdminInfo(): string {
    //         return `${this.getUserInfo()}, Role: ${this.role}`;
    //     }
    // }
    // // インスタンスの作成
    // const admin1 = new AdminUser(2, "Alice", 28, "admin");

    // 普通の関数定義
    // const foo = (arg: string):string => {
    //     return arg;
    // }

    // // ジェネリクス関数（汎用性の高い関数を作りたいときに使用）
    // // 引数や返り値の型を呼び出し時に指定できる関数
    // const foo = <T>(arg: T): T => {
    //     return arg;
    // }
    // // 呼び出し時に型を指定
    // foo<string>("hello");

    // const fetchUserData = async () => {
    //     const response = await fetch("https://jsonplaceholder.typicode.com/users/status", {
    //         userId: 1,
    //     });
    //     // APIは期待する値が返ってくるとは限らない
    //     return response.data.status; // true, false, null, undefinedの可能性あり
    // }

    // // Null合体演算子（??）を使って、nullまたはundefinedの場合にデフォルト値falseを設定
    // const isActive:boolean = fetchUserData() ?? false;

    const fetchUserData = async () => {
        const response = await fetch("https://jsonplaceholder.typicode.com/users/info", {
            userId: 1,
        });
        return response.data;
    }
    const userInfoData = fetchUserData();
        // {
        //     userId: 1;
        //     name: "mike";
        //     age: 25;
        //     email: "";
        //     family: {
        //         father: "john", // familyプロパティが存在しない場合もある
        //         mother: "mary",
        //     }
        // }

    // オプショナルチェーン（?.）を使って、familyプロパティが存在しない場合でもエラーにならずにundefinedを返す
    const fatherName = userInfoData?.family?.father; // "john"

}
