import { Component } from 'react'
interface Exercise4State {
    complete: number;
}
export default class Exercise4 extends Component<{}, Exercise4State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            complete: 0,
        };
    }
    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({
            complete: Number(e.target.value)
        })
    }
    handleSubmit = (e) => {
        e.preventDefault();
        const complete = {
            complete: this.state.complete
        };
        console.log(complete);
        this.setState({
            complete: 0,
        })
    }
  render() {
    return (
      <div>
        <form action="" onSubmit={this.handleSubmit}><h2>Tien do hoan thanh: <span>{this.state.complete}%</span></h2>
        <input type="range" name="complete" value={this.state.complete} onChange={this.handleChange} min="0" max="100"/>
        <button type="submit">Submit</button>
        </form>
      </div>
    )
  }
}
