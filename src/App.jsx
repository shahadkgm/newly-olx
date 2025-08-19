import { Route, Routes } from 'react-router-dom'
import Home from './Components/Pages/Home'
import Details from './Components/Details/Details'
import Edit from './Components/Edit/Edit'
import {  FavoriteProvider } from './Components/Context/FavoriteContex'
import FavoritePage from './Components/Pages/FavoritePage'


const App = () => {
  return (
    <>
    <FavoriteProvider> 
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/details' element={<Details/>}/>
        <Route path='/Edit' element={<Edit/>}/>
        <Route path='/favorites' element={<FavoritePage/>}/>
      </Routes>
       </FavoriteProvider>
    </>
  )
}

export default App
