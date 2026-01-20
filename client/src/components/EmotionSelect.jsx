// components/EmotionSelect.jsx
export default function EmotionSelect({ value, onChange }) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)}>
      <option value="">Select emotion</option>
      <option value="sad">Sad</option>
      <option value="anxious">Anxious</option>
      <option value="lonely">Lonely</option>
      <option value="overwhelmed">Overwhelmed</option>
      <option value="loved">Loved</option>
    </select>
  );
}
