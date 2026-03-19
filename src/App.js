import { Outlet } from 'react-router-dom';

function App() {
  return (
    <main>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <div id="main-content">
        <Outlet />
      </div>
    </main>
  );
}

export default App;
