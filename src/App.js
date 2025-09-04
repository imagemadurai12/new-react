import './css/Style.css';
import Card from './components/Card';

function App() {
  return (
    <div className="app">

      <header>
          <div className="wrapper"></div>
      </header>
      <main>
          <div className="wrapper">
              <Card title="Strawberry Shake" description="Finest Strawberries, Milk, Sugar"/>
              <Card title="Chocolate Fantasy" description="Brownie with chocolate sauce topped with Vanilla Ice cream"/>
              <Card title="Mediterranean Delight" description="Nuts and Dates from the soils of Algeria"/>
          </div>
      </main>

    </div>
  );
}

export default App;
