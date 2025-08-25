import { Component } from 'react'
import Toolbar from './Toolbar'
import Table from './Table'

export default class StudentManager extends Component {
  render() {
    return (
      <div>
        <div style={{ display: "flex", flexDirection: "row" }}>
          <h2 className="">Quản lý sinh viên</h2>
          <button className="" style={{ backgroundColor: "blue", width: "150px", height: "30px", marginLeft: "20px" , color: "white", borderRadius: "5px" }}>
            Thêm mới sinh viên
          </button>
        </div>
        <Toolbar />
        <Table />
      </div>
    )
  }
}
