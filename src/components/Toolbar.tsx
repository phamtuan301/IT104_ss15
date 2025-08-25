import  { Component } from "react";
export default class Toolbar extends Component {
  render() {
    return (
      <div className="">
        <div className="">
          <select className="">
            <option>Sắp xếp theo tuổi</option>
          </select>
          <input
            type="text"
            placeholder="Tìm kiếm từ khóa theo tên hoặc email"
            className=""
          />
        </div>
      </div>
    );
  }
}

