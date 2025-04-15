import { JsonView, allExpanded, defaultStyles, darkStyles } from "react-json-view-lite";
import "react-json-view-lite/dist/index.css";

interface JsonViewerProps {
  json: Object[];
}

export const JsonViewer = ({ json }: JsonViewerProps) => {
  return (
    <div className="jsonview-container">
      <p>Raw Json file here:</p>
      <div className="json">
        <JsonView data={json} shouldExpandNode={allExpanded} style={defaultStyles} />
      </div>
    </div>
  );
};
