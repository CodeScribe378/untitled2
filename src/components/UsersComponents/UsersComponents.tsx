import {getUsers} from "@/src/services/api.service";
import UserComponent from "@/src/components/UserComponent/UserComponent";


export const UsersComponents =async()=>{
    const users = await getUsers()
    return (
        <div>
        {users.map((user)=><UserComponent key={user.id} user={user}/>)}
        </div>
    )
}