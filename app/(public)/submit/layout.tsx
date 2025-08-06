import {Metadata} from "next";
import React from "react";


export const metadata: Metadata ={
    title: 'Submit Layout title'
}


type Props={
    children: React.ReactNode
}

const SubmitLayout =({children}: Props)=>{
    return(
        <div>
            {children}
        </div>
    )
}
export default SubmitLayout