function Greeting(props){
  return <h1>Hello, I am {props.name}!</h1>
}

function App() {
  const name = "Jolo";

  return <div>
    <Greeting name="Joseph"/>
    <Greeting name="Ryan"/>
  </div>
}

export default App;
