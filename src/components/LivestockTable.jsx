export default function LivestockTable({ data }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Type</th>
          <th>Breed</th>
          <th>Weight (lbs)</th>
          <th>Price ($)</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {data.map(item => (
          <tr key={item.id}>
            <td>{item.type}</td>
            <td>{item.breed}</td>
            <td>{item.weight}</td>
            <td>{item.price}</td>
            <td>{item.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
