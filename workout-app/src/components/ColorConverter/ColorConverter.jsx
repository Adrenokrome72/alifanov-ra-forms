import { useState } from 'react';
import './ColorConverter.css';

export default function ColorConverter() {
  const [hex, setHex] = useState('#');
  const [result, setResult] = useState('');

  const handleChange = (e) => {
    const value = e.target.value;
    setHex(value);
    
    if (value.length === 7) {
      if (/^#[0-9A-Fa-f]{6}$/.test(value)) {
        const r = parseInt(value.slice(1, 3), 16);
        const g = parseInt(value.slice(3, 5), 16);
        const b = parseInt(value.slice(5, 7), 16);
        setResult(`RGB: ${r}, ${g}, ${b}`);
      } else {
        setResult('Ошибка!');
      }
    } else {
      setResult('');
    }
  };

  const bgColor = result.startsWith('RGB') 
    ? `rgb(${result.slice(5)})` 
    : result === 'Ошибка!' ? '#ff0000' : '#ffffff';

  return (
    <div className="converter" style={{ backgroundColor: bgColor }}>
      <div className="converter-card">
        <input 
          type="text" 
          value={hex} 
          onChange={handleChange}
          maxLength={7}
          placeholder="#000000"
        />
        <div className="result">{result}</div>
      </div>
    </div>
  );
}