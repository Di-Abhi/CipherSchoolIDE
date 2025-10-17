import React, { useMemo } from "react";
import { Sandpack } from "@codesandbox/sandpack-react";

const EditorAndPreview = ({ 
  files = {}, 
  activeFile, 
  onFileChange, 
  theme = "light", 
  options = {} 
}) => {
  // Build Sandpack files from `files` object
  const sandpackFiles = useMemo(() => {
    const result = {};
    Object.keys(files).forEach((path) => {
      result[path] = files[path].code ?? files[path];
    });
    return result;
  }, [files]);

  return (
    <div className="flex flex-col flex-1 h-full">
      <Sandpack
        template="react"
        files={sandpackFiles}
        options={{
          activeFile: activeFile || "/src/App.js",
          showConsole: false,
          showConsoleButton: true,
          showOpenInCodeSandbox: false,
          editorHeight: 500,
          ...options,
        }}
        theme={theme === "dark" ? "dark" : "light"}
        customSetup={{
          dependencies: {
            react: "18.2.0",
            "react-dom": "18.2.0",
          },
        }}
      />
    </div>
  );
};

export default EditorAndPreview;
