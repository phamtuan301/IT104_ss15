import  { Component } from "react";
import Status from "./Status";
import ActionButton from "./ActionButton";
type Student = {
  id: string;
  name: string;
  dob: string;
  email: string;
  status: string;
};
type StudentRowProps = {
  student: Student;
  index: number;
};

export default class Row extends Component<StudentRowProps> {
  render() {
    const { student, index } = this.props;
    return (
      <tr className="">
        <td className="">{index}</td>
        <td className="">{student.id}</td>
        <td className="">{student.name}</td>
        <td className="">{student.dob}</td>
        <td className="">{student.email}</td>
        <td className="">
          <Status status={student.status} />
        </td>
        <td className="">
          <ActionButton />
        </td>
      </tr>
    );
  }
}
