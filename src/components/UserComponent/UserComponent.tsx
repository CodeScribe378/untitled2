import Link from "next/link";
import {IUsers} from "@/src/Models/IUsers";
import {FC} from "react";

type Props ={
    user: IUsers
}
const UserComponent: FC<Props> =async({user})=>{
    return (
        <div key={user.id}>
            <Link href={{
                pathname: '/users/' + user.id.toString(),
                query: {...user}
            }}>{user.name}</Link>
        </div>
    )
}
export default UserComponent