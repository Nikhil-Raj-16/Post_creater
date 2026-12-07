import React from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import CreatePost from './pages/CreatePost'
import Feeds from './pages/Feeds.jsx'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/create-post' element={<CreatePost/>} />
        <Route path='/feed' element={<Feeds/>} />
      </Routes>
    </Router>
  )
}

export default App
