interface KeyListProps {
  keyName: string;
  index: number;
}

export const KeyList = ({ keyName, index }: KeyListProps) => {
  return (
    <div className="keyListItem" key={index}>
      <p>{keyName}</p>
      <select name="select-type" id="select-type">
        <option value="default">---</option>
        <option value="title">Title</option>
        <option value="Info">Info</option>
        <option value="Price">Price</option>
        <option value="Amount">Amount</option>
      </select>
      <input type="text" placeholder="Custom key..." />
      <div>
        <input type="checkbox" id="use" name="published" value="use" />
      </div>
    </div>
  );
};
