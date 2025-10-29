import './App.css'
import { AboutUs } from './AboutUs.jsx'
import { Member } from './member.jsx'
 

function App() {
  const appStyle = { backgroundColor: "yellow", textAlign: "center"};
  const peoples = [
    {name:"charan", city:"Hyderabad"},
    {name:"varun", city:"Hyderabad"},
    {name:"ram", city:"Hyderabad"},
    {name:"Arjun", city:"vijayawada"},
    {name:"prabhas", city:"rajamandry"},
    {name:"chiru", city:"Hyderabad"},
    {name:"kiran", city:"Hyderabad"},
    {name:"jai krishna", city:"Hyderabad"},
    {name:"naveen", city:"ongole"},
    {name:"tharak", city:"tirupathi"},
    {name:"teja", city:"kakinada"},
    {name:"sai", city:"vijayawada"},
    {name:"anupama", city:"kerala"},
  ]
  


  return (
    <>
    <h1 style={appStyle}>
      This is First Project
      </h1>
    <AboutUs />
    <div class="members-container">
      {peoples.map(function(value){
        return <Member name={value.name} city ={value.city}/>

      })}
    {/* <Member name="Charan" city ="Hyderabad"/>
    <Member name="mahesh" city ="Chennai"/>
    <Member name="Arjun" city ="Bengulor"/> */}
    </div> 
      
    </>
  )
}

export default App
