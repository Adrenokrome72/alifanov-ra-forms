import { useState } from 'react';
import TrainingForm from './TrainingForm';
import TrainingTable from './TrainingTable';
import './TrainingTracker.css';

export default function TrainingTracker() {
  const [trainings, setTrainings] = useState([]);
  const [editingItem, setEditingItem] = useState(null);

  const handleAdd = (newItem) => {
    if (editingItem) {
      // Редактирование
      setTrainings(trainings.map(item => 
        item.id === editingItem.id ? { ...newItem, id: item.id } : item
      ));
      setEditingItem(null);
    } else {
      // Добавление
      const existing = trainings.find(t => t.date === newItem.date);
      
      if (existing) {
        setTrainings(trainings.map(item => 
          item.id === existing.id 
            ? { ...item, km: item.km + newItem.km } 
            : item
        ));
      } else {
        setTrainings([...trainings, { ...newItem, id: Date.now() }]);
      }
    }
  };

  const handleDelete = (id) => {
    setTrainings(trainings.filter(item => item.id !== id));
  };

  return (
    <div className="tracker">
      <h1>Учёт тренировок</h1>
      <TrainingForm 
        onSubmit={handleAdd} 
        editData={editingItem} 
      />
      <TrainingTable 
        data={trainings} 
        onDelete={handleDelete} 
        onEdit={setEditingItem} 
      />
    </div>
  );
}