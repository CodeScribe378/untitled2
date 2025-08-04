import {IUsers} from "@/src/Models/IUsers";


export const getUsers =async(): Promise<IUsers[]>=>{
    const users = await fetch('https://jsonplaceholder.typicode.com/users')
        .then((value)=>value.json())
    return users
}