import  { Component } from 'react'
interface Exercise1State {
    birth: string;
}
export default class Exercise1 extends Component<{}, Exercise1State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            birth: "",
        }
    }
    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({
            birth: e.target.value
        })
    }
    handleSubmit = (e) => {
        e.preventDefault();
        const birth = {
            birth: this.state.birth
        };
        console.log(birth);
        this.setState({
            birth: "",
        })
    }
  render() {
    return (
      <div>
        <form action="" onSubmit={this.handleSubmit}>
        <h2>Ngay sinh: <span>{this.state.birth}</span></h2>
        <input type="date" name="date" value={this.state.birth} onChange={this.handleChange} placeholder="Birth" />
        <button type="submit">Submit</button>
        </form>
      </div>
    )
  }
}
