function useCard({username,age,isLoggedIn,userInfo,skills}){
    return(
        <div style={{
            border:"2px solid orange",
            padding:"20px"
        }}>
            <h2>NAme:{username}</h2>
            <p>Age:{age}</p>
            <p>status:{isLoggedIn ? "logged in": "non logged in"}</p>
            <h3>{userInfo.city}</h3>
            <h4>skills</h4>
            <ui>
                {skills.map((skills,index)=>(
                    <li>{skills}</li>
                ))}
            </ui>

        </div>
    )
}
export default useCard