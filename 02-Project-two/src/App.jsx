import './App.css'
import UserCard from './components/UserCard'
import biswa from './assets/biswa-port.jpeg'
import Maharana from './assets/Maharana.png'
import PrithviRaj from './assets/prithviraj.png'

function App() {
  return (
    <>
      <div className='container'>
        <UserCard name="Love Rana" desc="Hey I am Description-1" image={biswa} style={{"border-radius":"10px"}}/>
        <UserCard name="Maharana Pratap" desc="Hey I am Description-2" image={Maharana}/>
        <UserCard name="PrithviRaj Chuhan" desc="Hey I am Description-3" image={PrithviRaj}/>
        <UserCard />
      </div>
    </>
  )
}

export default App



