import island from "./assets/desert-island_1f3dd-fe0f.png";
import suitcase from "./assets/suitcase-vintage-sign.png";

function App() {
  return (
    <div class="app">
      <Logo />
      <Form />
    </div>
  );
}

function Logo() {
  return (
    <>
      <h1 >
        <img
          src={island}
          alt="island"
          width="80px"
          style={{ marginRight: "18px", verticalAlign: "middle" }}
        />
        FAR AWAY
        <img
          src={suitcase}
          alt="island"
          width="120px"
          style={{ marginLeft: "12px", verticalAlign: "middle" }}
        />
      </h1>
    </>
  );
}

function Form() {
  return <h3 class="add-form">what do you need for your 😍 trip?</h3>;
}

export default App;
