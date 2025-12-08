import type { TextInputProps } from '../../types';

export const TextInput: React.FC<TextInputProps> = ({
  onTextChange,
  placeholder = "Start typing your content here...",
  initialValue = ""
}) => {
  return (
    <div className="textarea-container">
      <textarea
        placeholder={placeholder}
        defaultValue={initialValue}
        onChange={(e) => onTextChange(e.target.value)}
        rows={8}
      />
    </div>
  );
};

