import logo from './logo.svg';
import './App.css';
import Header from './Componenets/Header/Header';
import Content from './Componenets/Content/Content';
import Footer from './Componenets/Footer/Footer';

function App() {
  return (
       <div className="flex flex-col">
       <Header/>
       <Content/>
       <Footer/>

      
       </div>
  );
}

export default App;
