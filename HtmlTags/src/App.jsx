import './App.css';

function App() {
  return (
    <div className="container">
      <h1>Welcome to My HTML Tags Demo</h1>

     
      <marquee behavior="scroll" direction="left">
        This is a moving marquee text made with HTML tags!
      </marquee>

      <p>This is a paragraph tag.</p>

    
      <img
        src="https://via.placeholder.com/150"
        alt="Sample"
        className="sample-img"
      />

      <a href="https://react.dev" target="_blank" rel="noreferrer">
        Visit React Docs
      </a>

      <ul>
        <li>HTML</li>
        <li>CSS</li>
        <li>React</li>
      </ul>
      <button>Click Me!</button><br /><br />
    </div>
  );
}

export default App;

