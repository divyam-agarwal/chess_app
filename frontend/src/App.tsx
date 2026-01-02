import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Landing } from './screens/Landing'
import { Game } from './screens/Game'
import { AuthProvider } from './AuthProvider'
import { ProtectedRoute } from './ProtectedRoute'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter >
        <AuthProvider >
          <Routes>
            <Route path ="/" element = {<Landing />} />
              <Route element={<ProtectedRoute />}>
                <Route path="/game" element={<Game />} />
              </Route>
            
          </Routes>
        </AuthProvider>
        
      </BrowserRouter>
    </>
  )
}

export default App
