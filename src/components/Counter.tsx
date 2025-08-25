import { Component } from "react";
export default class Counter extends Component {
  state = {
    count: 0,
  };
  intervalId: number | undefined;
  componentDidMount() {
    this.intervalId = window.setInterval(() => {
      this.setState((prev) => ({
        count: prev.count === 10 ? 0 : prev.count + 1,
      }));
    }, 1000);
  }
  componentWillUnmount() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
  render() {
    return (
      <div>
        <p>Counter: {this.state.count}</p>
      </div>
    );
  }
}
