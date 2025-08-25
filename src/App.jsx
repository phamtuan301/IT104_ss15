import { useState } from 'react'
import Exercise1 from './components/Exercise1'
import Exercise2 from './components/Exercise2'
import Exercise3 from './components/Exercise3'
import Exercise4 from './components/Exercise4'
import StudentManager from './components/StudentManager'
import ListPost from './components/ListPost'
import Clock from './components/Clock'
import Counter from './components/Counter'
function App() {
  return (
    <>
      <Exercise1/>
      <Exercise2/>
      <Exercise3/>
      <Exercise4/>
      <StudentManager/>
      <ListPost/>
      <Clock/>
      <Counter/>
    </>
  )
}

export default App
