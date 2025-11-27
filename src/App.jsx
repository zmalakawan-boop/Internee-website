import { useState } from 'react'
import reactLogo from './assets/react.svg'
import 'bootstrap/dist/css/bootstrap.min.css'
import Header from './header';
import Slider from './Slider';
import { MainBody } from './MainBody';

function App() {
  return (
    <>
      <Header />
      <Slider />
      <MainBody />
    </>
  )
}

export default App
