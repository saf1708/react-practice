import logo from './logo.svg';
import './App.css';
import Item from './components/Item';
import Button from './components/Button';



function App() {
  return (
    <>
    <Item name = "Safeek" data = "20"></Item>
    <Button btn1='submit'></Button>
    
    <Item name = "Safeek1" data = "22"></Item>
    <Item name = "Safeek2" data = "24"></Item>
    <Item name = "Safeek3" data = "26" btn = "Submit"></Item>
    <div className="App">

     <p>Hiii</p>
    </div>
    </>
    
  );
}

export default App;
