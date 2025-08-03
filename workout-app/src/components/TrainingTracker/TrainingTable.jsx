import { format } from 'date-fns';

export default function TrainingTable({ data, onDelete, onEdit }) {
  const sortedData = [...data].sort(
    (a, b) => new Date(b.date.split('.').reverse().join('-')) - 
              new Date(a.date.split('.').reverse().join('-'))
  );

  return (
    <table>
      <thead>
        <tr>
          <th>Дата</th>
          <th>Пройдено км</th>
          <th>Действия</th>
        </tr>
      </thead>
      <tbody>
        {sortedData.map((item) => (
          <tr key={item.id}>
            <td>{format(
              new Date(item.date.split('.').reverse().join('-')), 
              'dd.MM.yyyy'
            )}</td>
            <td>{item.km.toFixed(1)}</td>
            <td>
              <button onClick={() => onEdit(item)}>✎</button>
              <button onClick={() => onDelete(item.id)}>✘</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}