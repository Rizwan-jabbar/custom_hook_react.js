import UserSide from './components/userSide/userSide'
import useCounter from './customHook/customHook'
function App () {
  const [count , increment , decrement , customValue] = useCounter()
  return (
    <>

    <h1>we are learning to custom hooks</h1>

 <h3>app.js side</h3>
    <h1>{count}</h1>
    <button onClick={() => increment()} >increment</button>
    <button onClick={() => decrement()} >decrement</button>
    <button onClick={() => customValue()} >customValue</button>
    
    <UserSide/>
    </>
  )
}

export default App