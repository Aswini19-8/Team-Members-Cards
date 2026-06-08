// import avatar from "./avatar.jpeg";
import "./Parent.css";
// import girl from "./girl.jpg";
// import boy from "./boy.jpg";
const Team=(Props)=>{
    const {name,role,skills,image}=Props;
return (
    <>
    
    <div >
       
    <fieldset style={{margin:"20px",width:"50vh",height:"100vh",background:"linear-gradient(tomato,aqua)",
        borderStyle:"groove",borderRadius:"10px",borderColor:"blue",
    }} className="filed">
        
         
<img src={Props.image} style={{width:"20vh",height:"20vh",borderRadius:"30vh"}}/>
        
       <h2>Name: {Props.name}</h2>
       <h2>Role: {Props.role}</h2>
       <h2>Skills: 
        {
            skills.map((element,index)=>{
                return (<p key={index}>{element}</p>);
            })
        }
       </h2>
       </fieldset>
       </div>
    </>
)
}
export default Team;