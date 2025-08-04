import {FC} from "react";


type Props={
    searchParams: Promise<{[key:string]: string|string[]|undefined}>
}
const SubmitPage: FC<Props>=async({searchParams})=>{
    const {name} = await searchParams

    return(
        <div>
            {name}
        </div>

    )
}
export default SubmitPage