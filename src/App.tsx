
import { CharacterCounter } from './components/CharacterCounter/CharacterCounter';
import './App.css'

function App() {
  //const [count, setCount] = useState(0)
return (
    <div className="container">
  <header className="header">
        <h1>Character & Word Counter</h1>
      </header>

      <main className="main-content">
        <CharacterCounter
          minWords={25}
          maxWords={300}
        />
      </main>
    </div>
  );
}

export default App;
