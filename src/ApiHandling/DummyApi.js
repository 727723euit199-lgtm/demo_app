import React from 'react'
import axios from 'react'
const DummyApi = () => {


    const handleGet=()=>{
        axios.get ("https://jsonplaceholder.typicode.com/users")
        .then(res=>{
            console.log("response=============>>>>>>>",res)
        })
    }
  return (
    <div>
        <h1>Welcome to Api Handling!!!</h1>
      <button onClick={handleGet}>Get+</button>
    </div>
  )
}

export default DummyApi
