import Board from './components/Board';
import Dice from './components/Dice';

function App() {
  return (
    <div style={{ textAlign: 'center' }}>
      <h1>🎮 Chamfulpani</h1>

      <Dice />
      <Board />
    </div>
  );
}

export default App;