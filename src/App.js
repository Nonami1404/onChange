import { Component } from "react";
import "./App.css";

class Smth extends Component {
  constructor(props) {
    super(props);
    this.state = {
      years: 14,
      position: ""
    };
  }

  nextYear = () => {
    this.setState((state) => ({
      years: state.years + 1
    }));
  };
  change = (e) => {
    this.setState({
      position: e.target.value
    })
  }

  render() {
    const { name, surname, link } = this.props;
    return (
      <div className="smth">
        <button onClick={this.nextYear}>+++++</button>
        <h1>
          My name is {name}, my surname: {surname} age-{this.state.years}, position-{this.state.position}
        </h1>
        <a href={link}>My web</a>
        <form>
          <span>Введите свое звание:</span>
          <input type="text" onChange={this.change}></input>
        </form>
      </div>
    );
  }
}

function App() {
  return (
    <div className="App">
      <Smth name="Behzod" surname="Muratov" link="https://instagramm.com" />
      <Smth name="Behzod" surname="Muratov" link="https://instagramm.com" />
      <Smth name="Behzod" surname="Muratov" link="https://instagramm.com" />
    </div>
  );
}

export default App;
