export const test = () => {

    const name:string = "mike"; //string
    const age:number = 30; // number
    const isStudent:boolean = false; // boolean
    const hobbies:string[] = ["reading", "gaming", "coding"]; // array of strings
    const address:object = { // object
        street: "123 Main St",
        city: "Los Angeles",
        state: "CA"
    };
    const today:Date = new Date(); // Date
    const none:null = null; // null
    const notDefined:undefined = undefined; // undefined
    const ranom:any = "hello"; // any（なんでもOK）
    const gender: "male" | "female" = "male"; // union type（指定した値だけOK）
    const value: string | number | null = 42; // union type（stringかnumberだけOK）

    // 引数に文字列の配列を受け取り、その中身の順番を逆にして返す関数
    // 例: ["a", "b", "c"] => ["c", "b", "a"]
    // ？はオプション引数のため指定しなくても良い 
    const reverseArray = (arr: string[], hasTom?:boolean): string[] => {
        const reversedArray: string[] = [];
        let index: number = arr.length - 1;

        while (index >= 0) {
            reversedArray.push(arr[index]);
            index--;
        }

        if(hasTom) {
            reversedArray.push("Tom");
        }

        return reversedArray;
    };
    console.log("Reversed Array:", reverseArray(["a", "b", "c"]));
    console.log("Reversed Array:", reverseArray(["a", "b", "c"], true));

}
