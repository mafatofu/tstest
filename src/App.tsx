/* eslint-disable no-unused-vars */
/*
Q1. 여러분의 이름, 나이, 출생지역을 변수로 각각 저장해봅시다. 
물론 타입도 알아서 지정해보십시오. 이건 쉬우니 답은 없습니다.

Q2. 여러분이 가장 좋아하는 곡과 가수이름을 변수에 object 자료형으로 담아보십시오.
object 안엔 노래 제목과 가수이름이 들어가면 됩니다.
근데 제목과 가수는 문자만 들어올 수 있어야합니다. 

Q3. 다음과 같이 생긴 자료의 타입지정을 해보도록 합시다.
let project = {
  member : ['kim', 'park'],
  days : 30,
  started : true,
}
*/
import "./App.css";

function App() {
  //Q1. 여러분의 이름, 나이, 출생지역을 변수로 각각 저장해봅시다.
  let 이름: String = "kim lee park";
  let 나이 = 40;
  let 출생지역 = "korea";
  /**
   * Q2. 여러분이 가장 좋아하는 곡과 가수이름을 변수에 object 자료형으로 담아보십시오.
    object 안엔 노래 제목과 가수이름이 들어가면 됩니다.
    근데 제목과 가수는 문자만 들어올 수 있어야합니다. 
  */
  interface songInfo {
    name: string;
    singer: string;
  }
  let info1: songInfo = {
    name: "mr.hong",
    singer: "ai",
  };
  /**
   * Q3. 다음과 같이 생긴 자료의 타입지정을 해보도록 합시다.
    let project = {
      member : ['kim', 'park'],
      days : 30,
      started : true,
    }
   */
  interface projectObj {
    member: string[];
    days: number;
    started: boolean;
  }
  let projectInfo1: projectObj = {
    member: ["kim", "park"],
    days: 30,
    started: true,
  };
  console.log(projectInfo1);
  return (
    <>
      <div>
        <span>{이름}</span>
        <br />
        <span>{나이}</span>
        <br />
        <span>{출생지역}</span>
        <br></br>
      </div>
    </>
  );
}

export default App;
