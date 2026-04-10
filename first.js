const element=React.createElement('h1',{id:"first",className:"second",style:{color:"blue",fontSize:"30px"}},"hello coder Army")
const element1=React.createElement('h2',{id:"second",className:"second",style:{color:"yellow",fontSize:"30px"}},"kaise ho tum")

const div1=React.createElement('div',{},[element,element1]);



const ReactRoot=ReactDOM.createRoot(document.getElementById('root'));
// ReactRoot.render(element);
// ReactRoot.render(element1);

ReactRoot.render(div1);






{/* <div>
<h1></h1> element
<h2></h2>  element1
</div> */}


// <div>
//     <div>
//         <h1>
//             <p></p>
//         </h1>
//     </div>
// </div>


