import React, { Component } from 'react'

class Task1 extends Component {
    state={name:"user"}
    handleChange = ()=>{
        this.setState({name:"Sathish"})
    }
  render() {
    return (
      <div>
        <h1>welcome :{this.state.name}</h1>
        <button onClick={this.handleChange}>update</button>
      </div>
    )
  }
}
export default Task1


