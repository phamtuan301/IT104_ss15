import  { Component } from 'react'
interface Exercise1State {
    email: string;
}
export default class Exercise1 extends Component<{}, Exercise1State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            email: "",
        }
    }
    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({
            email: e.target.value
        })
    }
    handleSubmit = (e) => {
        e.preventDefault();
        const email = {
            email: this.state.email
        };
        console.log(email);
        this.setState({
            email: "",
        })
    }
  render() {
    return (
      <div>
        <input type="email" name="email" value={this.state.email} onChange={this.handleChange} placeholder="Email" />
        <button type="submit" onClick={this.handleSubmit}>Submit</button>
      </div>
    )
  }
}
