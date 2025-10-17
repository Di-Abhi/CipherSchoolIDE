export const defaultFiles = {
  "/src/index.js": {
    code: `import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);`,
    active: true
  },
  "/src/App.js": {
    code: `import React from "react";
export default function App(){
  return (
    <div style={{padding:20}}>
      <h1>CipherStudio — Hello 👋</h1>
      <p>Edit files in the left panel and see live preview.</p>
    </div>
  );
}`,
    active: true
  },
  "/src/index.css": {
    code: `body { font-family: Inter, system-ui, sans-serif; }`,
    active: true
  },
  "/package.json": {
    code: `{
  "name":"cipherstudio-project",
  "version":"1.0.0",
  "dependencies": {
    "react": "18.2.0",
    "react-dom": "18.2.0"
  }
}`
  }
};
