import { useState } from 'react';

export default function TrainingForm({ onSubmit, editData }) {
  const [date, setDate] = useState(editData?.date || '');
  const [km, setKm] = useState(editData?.km || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ date, km: parseFloat(km) });
    setDate('');
    setKm('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Дата (ДД.ММ.ГГГГ):
        <input
          type="text"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          pattern="\d{2}\.\d{2}\.\d{4}"
        />
      </label>
      
      <label>
        Пройдено км:
        <input
          type="number"
          value={km}
          onChange={(e) => setKm(e.target.value)}
          required
          step="0.1"
          min="0.1"
        />
      </label>
      
      <button type="submit">{editData ? 'Обновить' : 'Добавить'}</button>
    </form>
  );
}