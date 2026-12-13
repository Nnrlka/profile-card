import Photo from './Photo'
function ProfileCard(props) {
  return ( 
    <div className="profile">
      <Photo />
      <h1>{props.name}</h1>
      <p>{props.about}</p>
    </div> 
    
  )
}


export default ProfileCard
