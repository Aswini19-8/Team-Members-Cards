import Child from "./Child";
const Parent=()=>{
    return (
        <>
        <Child msg={"Aswini"}
               number={1}
               flg={true}
               arr={[10,20,30,40,50]}
               obj1={{"a1":"aswini"}}
               obj={[{"id":"1","Name":"Aswini","Role":"developer"},
                      {"id":"2","Name":"pavani","Role":"AI developer"},
                      {"id":"3","Name":"bhavani","Role":"designer"}
                      ,{"id":"4","Name":"sailaja","Role":"Graphic Designer"} 
               ]}
               ></Child>
        
        </>
    )
}
export default Parent;