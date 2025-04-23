"use client";

interface KeyListProps {
  keyName: string;
  index: number;
  onToggle: (keyName: string) => void;
}

export const KeyList = ({ keyName, index, onToggle }: KeyListProps) => {
  return (
    <div className="keyListItem" key={index}>
      <p>{keyName}</p>
      <div>
        <input
          type="checkbox"
          id="use"
          name="published"
          value="use"
          onChange={() => onToggle(keyName)}
        />
      </div>
    </div>
  );
};
