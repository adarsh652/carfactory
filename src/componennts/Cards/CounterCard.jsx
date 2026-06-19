import { useState } from "react";
import PrimaryButton from "../Buttons/PrimaryButton";

function CounterCard(){
    const [count, setCount] = useState(0);



    return(
        <div className="card card-body">
            <h2>Count: {count}</h2>

            <PrimaryButton text="increase" onClick={()=> setCount(count+1)} />

        </div>
    )

}
export default CounterCard;



