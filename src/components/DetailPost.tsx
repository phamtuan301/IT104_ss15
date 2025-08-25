import  { Component } from "react";
type DetailPostProps = {
  data: {
    id: number;
    title: string;
    content: string;
    author: string;
  };
};
export default class DetailPost extends Component<DetailPostProps> {
  render() {
    const { id, title, content, author } = this.props.data;
    return (
      <div className="" style={{borderBottom: "1px solid black", padding: "10px", marginBottom: "10px"}}>
        <p><strong>Id:</strong> {id}</p>
        <p><strong>Title:</strong> {title}</p>
        <p><strong>Content:</strong> {content}</p>
        <p><strong>Author:</strong> {author}</p>
      </div>
    );
  }
}
