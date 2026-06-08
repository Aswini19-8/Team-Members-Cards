const Child=(Props)=>{
    const {msg,number,flg,arr,obj1,obj}=Props;
 return(
    <>
 <h1>{msg}</h1>
 <h1>{number}</h1>
 <h1>{JSON.stringify(flg)}</h1>
 {
    arr.map((element,index)=>{
       return <h1 key={index}>{element}</h1>
    })
 }
 <h1>{obj1.a1}</h1>
 
 <table border={10}
        cellPadding={10}
        cellSpacing={10}
        align="center">
    <thead>
        <tr>
            <th>id</th>
            <th>Name</th>
            <th>Role</th>
        </tr>
    </thead>
    <tbody>
        {
            obj.map((element,index)=>{
              return (<tr key={index}>
                    <td>{element.id}</td>
                    <td>{element.Name}</td>
                    <td>{element.Role}</td>
                    
                </tr>)
            })
        }
    </tbody>
 </table>

    </>
 )
}
export default Child;