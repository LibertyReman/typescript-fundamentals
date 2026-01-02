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

}
