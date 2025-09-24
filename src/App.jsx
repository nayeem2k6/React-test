
import './App.css'
import AvailablePlayers from './Component/AvaiblePlayers/AvailablePlayers'
import SelectedPlayers from './Component/AvaiblePlayers/SelectedPlayers/SelectedPlayers'
import Navbar from './Component/AvaiblePlayers/Navbar'
import { Suspense, useState } from 'react'

const fetchPlayers = async () =>{
  const res = await fetch("/players.json")
  return res .json()
}
const playerPromise = fetchPlayers()
function App() {
  const [toggle,setToggle] = useState(true)
  const [AvailableBlance,setAvailableBlance] = useState(60000000)
  


  return (
    <>
    <Navbar AvailableBlance={AvailableBlance}></Navbar>

      <div className=' max-w-[1200px] mx-auto flex justify-between items-center'>
        <h1 className='font-bold text-2xl'>Available Player</h1>
        <div className='font-bold'>
          <button onClick={()=>setToggle(true)} className={`py-3 px-4 border-1 border-r-0 border-gray-300 rounded-l-2xl ${toggle===true?"bg-[#E7FE29]":""}`}>Available</button>
          <button onClick={()=>setToggle(false)} className={`py-3 px-4 border-1 border-l-0 rounded-r-2xl border-gray-200 ${toggle===false?"bg-[#E7FE29]":""}`}>Selected<span></span>(0)</button>
        </div>

      </div>
      {
        toggle === true?<Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
        <AvailablePlayers AvailableBlance={AvailableBlance} setAvailableBlance={setAvailableBlance} playerPromise={playerPromise}></AvailablePlayers>
      </Suspense> :<SelectedPlayers></SelectedPlayers>
      }
    

      
    </>
  )
}

export default App
