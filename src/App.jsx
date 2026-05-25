import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Fetch } from './Components/Fetch'
import { FetchByID } from './Components/FetchByID'
import { GetStudent } from './Components/GetStudent'
import { GetStudentById } from './Components/GetStudentById'
import { ProductFetch } from './Components/ProductFetch'
import { ProuductFetchId } from './Components/ProuductFetchId'
import { ProductInsert } from './Components/ProductInsert'
import { Exam } from './Components/Exam'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
      {/* <Fetch/>
      <FetchByID/> */}
      {/* <GetStudent/>
      <GetStudentById/> */}
      {/* <ProductFetch/>
      <ProuductFetchId/>
      <ProductInsert/> */}
      <Exam/>
    </div>
    </>
  )
}

export default App
