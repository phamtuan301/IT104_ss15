import  { Component } from "react";
export default class Clock extends Component {
  state = { time: new Date() };
  private timer?: number;

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState({ time: new Date() });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  render() {
    return <p>Thoi gian hien tai: {this.state.time.toLocaleTimeString()}</p>;
  }
}
