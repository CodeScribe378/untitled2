import {Metadata} from "next";
import React from "react";


export const metadata: Metadata ={
    title: 'AboutLayout metadata'
}

type Props = {
    children: React.ReactNode
}

const AboutLayout = ({children}: Props)=>{
    return(
        <div>
            layout page about
            {children}
        </div>
    )
}
export default AboutLayout