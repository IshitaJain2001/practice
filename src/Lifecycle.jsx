//    components - functional, class

import { Component } from "react";


  //js classes 

//   class Person{
//     constructor(){
//         super()
//     }
//   }


 
// Component 

export default class Lifecycle extends Component{
    constructor(props){
        super(props)
        this.state= {
            count:0
        }
       //mutate - directly chnage 

    //    states function - setState 
    }

    //re render -> 

//this.setState
componentDidMount(){
   console.log("component did mount");
    
}

increment=()=>{
//   this.state.count+1 

this.setState({
    count:this.state.count+1
})

// console.log(this.setState);

}

//shouldComponentUpdate 

 shouldComponentUpdate(nextProps,nextState){
// true

if(this.state.count !== nextState.count){
return true;
}

return false 
 }

 componentDidUpdate(prevProps,prevState){
    if(this.state.count !== prevState.count){
console.log("component update status-: ",true);

    }
else{
    console.log(false);
    
}
 }

 componentWillUnmount(){
    console.log("component will unmount soon.. ");
    
 }




    render(){
        return(
        <div>
            {this.state.count}
            {/* //instance  */}
            <h1>hello world </h1>
            <button onClick={this.increment}>increment </button>
        </div> 
        )
    }
}

//a - 10;
//increment a++ a- 11 , updation , re rendering - state 

//state - variable 

//state- variable 

// let count=0;

// count++ //1 //2

//hook 


   //useEffec t


 