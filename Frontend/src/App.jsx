import React from 'react'
import Landing from './Pages/Landing'
import Navbar from './Components/Navbar'
import Listing from './Pages/Listing'

const App = () => {
  return (
    <div className='h-full w-full'>
      <Navbar/>
      <Landing/>
      <Listing/>

    </div>
  )


}

export default App