import Productcard from "./Productcard.jsx"
import UserAvatar from "./UserAvatar.jsx"

  function App(){

  return (
    <div>
        <Productcard product={"chocolate"} cost={500} isavailable={"true"}
          />
          <Productcard product={"chocolate"} cost={500} isavailable={"false"}
          />
          < UserAvatar name={"Mounika"} course={"CSE"} RollNo={"24VV1A0539"} BloodGroup={"o+ve"} DOB={"October"}/>
          < UserAvatar name={"Pravallika"} course={"CSE"} RollNo={"24VV1A0535"} BloodGroup={"A+ve"} DOb={"August"}/>
    </div>
)
}

export default App
