import {Metadata} from "next";
import React from "react";

export const metadata: Metadata ={
    title: 'UserLayout'
}

type Props ={
    children: React.ReactNode
}

const UserLayout = ({children}: Props)=>{

    return(
        <div>
            user layout
            {children}
        </div>
    )
}
export default UserLayout