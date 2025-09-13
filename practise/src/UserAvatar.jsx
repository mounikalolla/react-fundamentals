import "./UserAvatar.css"
function UserAvatar({name, course, RollNo, BloodGroup, DOB}) {
    const titlestyle ={
    padding: '70px',
    border:'1px solid black',
    fontSize: 'medium',
    width:'200px',
    
}
    
    return (
        <>
            <div style={titlestyle}>
                <img src="download.jpg" alt="img" />
                <p className="name"> {name}</p>
                <p>Course : {course}</p>
                <p>Roll No : {RollNo}</p>
                <p>Blood Group : {BloodGroup}</p>
                <p>DOB : {DOB}</p>
            </div>
        </>
    )
}
export default UserAvatar