import  { Component } from "react";
import Row from "./Row";
type Student = {
  id: string;
  name: string;
  dob: string;
  email: string;
  status: string;
};
type TableState = {
  students: Student[];
};
export default class Table extends Component<{}, TableState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      students: [
        {
          id: "SV001",
          name: "Nguyễn Văn A",
          dob: "21/12/2023",
          email: "nva@gmail.com",
          status: "active",
        },
        {
          id: "SV002",
          name: "Nguyễn Thị B",
          dob: "21/11/2022",
          email: "ntb@gmail.com",
          status: "inactive",
        },
      ],
    };
  }
  render() {
    return (
      <table className="" style={{border: "1 px"}}>
        <thead>
          <tr>
            <th className="">Mã sinh viên</th>
            <th className="">Tên sinh viên</th>
            <th className="">Ngày sinh</th>
            <th className="">Email</th>
            <th className="">Trạng thái</th>
            <th className="">Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {this.state.students.map((s) => (
            <Row key={s.id} student={s}  />
          ))}
        </tbody>
      </table>
    );
  }
}
