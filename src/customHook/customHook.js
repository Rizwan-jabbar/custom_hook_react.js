import { useState } from "react"

const useCounter = () => {

    const [count , setCount] = useState(0);


    const increment = () => setCount(count + 1)
    const decrement = () => setCount(count > 1 ? count - 1 : 0);

    const customValue = () => setCount(count + 5)


    return [count , increment , decrement , customValue]
}


export default useCounter