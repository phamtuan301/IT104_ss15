import  { Component } from "react";
type StatusProps = {
  status: string;
};
export default class Status extends Component<StatusProps> {
  render() {
    const status = this.props.status;
    return status === "active" ? (
      <span className="">
        Đang hoạt động
      </span>
    ) : (
      <span className="">
        Ngừng hoạt động
      </span>
    );
  }
}
