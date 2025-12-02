export default function Page() {
  return (
    <table style={{ width: "100%", border:"1px solid black" }}>
      <tr>
        <th style={{textAlign: "left"}}>Company</th>
        <th style={{textAlign: "left"}}>Contact</th>
        <th style={{textAlign: "left"}}>Country</th>
      </tr>
      <tr>
        <td>Alfreds Futterkiste</td>
        <td>Maria Anders</td>
        <td>Germany</td>
      </tr>
      <tr>
        <td>Centro comercial Moctezuma</td>
        <td>Francisco Chang</td>
        <td>Mexico</td>
      </tr>
    </table>

  );
}