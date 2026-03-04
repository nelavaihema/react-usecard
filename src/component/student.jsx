function Student(props){
    const{name,city}=props
    return(
        <>
        <div>
            name:{name}<br/>
            city :{city}
        </div>
        </>
    )
}
export default Student