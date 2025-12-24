import React, { useState } from 'react'

const Count = () => {
    const [count, setCount] = useState(0)
    
    console.log(2);
    
    return (
        <>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <div>Count: {count}</div>
            <button onClick={() => setCount(count - 1)}>Decrement</button>
        </>
    )
}

export default Count