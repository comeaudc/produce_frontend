export default function ProductRow({ name, price, stocked }) {
  let style = { color: stocked ? "" : "red" };

  return (
    <tr>
      <td style={style}>{name}</td>
      <td>$ {price}</td>
    </tr>
  );
}