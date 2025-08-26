import React from 'react'

const List = () => {
    const arr1=["student1","student1","student1","student1","student1","student1"]
    const arr2=["69","96","88","43","83","20"]
  return (
    <div>
      <h1>order list</h1>
      <ol>
        <li>stud1</li>
        <li>stud2</li>
        <li>stud3</li>
        <li>stud4</li>
        <li>stud5</li>
        <li>stud6</li>

      </ol>
      <h1>key values using map func</h1>
      <ol> 
        {
            arr1.map((value,index)=>(<li key={index}>{value}</li>))
        }
      </ol>
      <ul>
        {
            arr2.map((value,index)=>(<li key={index}>{value}</li>))
        }
      </ul>
    </div>
  )
}

export default List
