const element = React.createElement("h1", {id:"first", className:"anu",style:{backgroundColor:"blue",color:"white"}}, "Hello Coder Army");
const element2 = React.createElement("h2", {id:"second", className:"anu",style:{backgroundColor:"black",color:"white"}}, "Kaise hai aap ");
const div1=React.createElement("div",{},[element,element2]);
const Reactroots = ReactDOM.createRoot(document.getElementById("root"));
Reactroots.render(div1);
