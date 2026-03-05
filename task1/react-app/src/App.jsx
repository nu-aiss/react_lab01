import { useState } from 'react';
import Counter from './Counter';
import './App.css';

function App() {
  const [isHighlighted, setIsHighlighted] = useState(false);

  const toggleHighlight = () => {
    setIsHighlighted(!isHighlighted);
  };

  return (
    <div className="App">
      <h2>Декларативный способ (React)</h2>
      <p className={isHighlighted ? 'highlight' : ''}>
        Этот текст можно подсветить.
      </p>
      <button onClick={toggleHighlight}>
        Подсветить/Убрать подсветку
      </button>
      <hr/> 

      <h2>Пример счётчика</h2>
      <Counter />
    </div>
  );
}

export default App;