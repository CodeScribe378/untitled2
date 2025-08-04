import {FC} from "react";
import {Metadata} from "next";
import {Params} from "next/dist/server/request/params";
import {IUsers} from "@/src/Models/IUsers";



type Props ={
    params: Promise <Params>
    searchParams: Promise<IUsers>
}

export const generateMetadata = async({params}: Props): Promise<Metadata>=>{
    const {id} = await params
    return{
        title: 'User page title' + id
    }
}

const UserPage: FC <Props>= async ({searchParams})=>{

    const awaitedSP = await searchParams

    return(
        <div>
            { awaitedSP && <div>{awaitedSP.name} - {awaitedSP.email}</div>}
        </div>
    )
}
export default UserPage