import NavBar from "./components/NavBar";
import Home from "./components/Home";
import Intraction from "./components/Intraction";
import {Route,Routes} from "react-router-dom";

const App = () => {
  return (
    <>
      <div>

        <header>
          <NavBar/>
          
        </header>


        <main>
<Routes>

<Route path="/" element={<Home/>}/>
<Route path="intraction" element={<Intraction/>} />




</Routes>


        </main>
        
      </div>

    </>
  );
}

export default App
