
import './App.css'
import ShoppingCart from './Component/ShoppingCart'
import { ThemeProvider } from "./Component/Ex2/ThemeProvider";
import Header from "./Component/Ex2/Header";
import Content from "./Component/Ex2/Content";
import RenderCounter from './Component/RenderCounter';
import Register from './Component/Register';
import RandomQuote from './Component/RandomQuote';
import KeyTracker from './Component/KeyTracker';
import ScrollToSection from './Component/ScrollToSection';
import Login from './Component/Login';


function App() {

  return (
    <>
      <ShoppingCart></ShoppingCart>

    <ThemeProvider>
      <Header />
      <Content />
    </ThemeProvider>

    <RenderCounter></RenderCounter>
    <Register></Register>
    <RandomQuote></RandomQuote>
    <KeyTracker></KeyTracker>
    <ScrollToSection></ScrollToSection>
    <Login></Login>
    
    </>
  )
}

export default App
