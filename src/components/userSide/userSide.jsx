import useCounter from "../../customHook/customHook"

function UserSide () {

    const [count ,  increment , decrement , customValue] = useCounter()

    return (
        <>
        <h2>user section</h2>
        <h2>{count}</h2>

        <button onClick={() => increment()}>increment</button>
        
        </>
    )
}

export default UserSide