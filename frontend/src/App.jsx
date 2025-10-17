import React, { useEffect, useState, useCallback } from "react";
import FileExplorer from "./components/FileExplorer";
import EditorAndPreview from "./components/EditorAndPreview";
import { defaultFiles } from "./utils/projectTemplate";
import { v4 as uuidv4 } from "uuid";
import debounce from "debounce";

const LS_KEY_PREFIX = "cipherstudio.project.";

function makeInitialProject() {
  return {
    projectId: uuidv4(),
    name: "untitled",
    files: JSON.parse(JSON.stringify(defaultFiles)),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

const App = () => {
  const [project, setProject] = useState(() => {
    const saved = localStorage.getItem(LS_KEY_PREFIX + "latest");
    if (saved) return JSON.parse(saved);
    return makeInitialProject();
  });
  const [selectedFile, setSelectedFile] = useState("/src/App.js");
  const [theme, setTheme] = useState("light");

  // autosave (debounced)
  const persistLocal = useCallback(
    debounce((p) => {
      p.updatedAt = new Date().toISOString();
      localStorage.setItem(LS_KEY_PREFIX + p.projectId, JSON.stringify(p));
      localStorage.setItem(LS_KEY_PREFIX + "latest", JSON.stringify(p));
    }, 700),
    []
  );

  useEffect(() => {
    persistLocal(project);
  }, [project, persistLocal]);

  // file operations
  const createFile = () => {
    const path = window.prompt("Enter new file path (e.g. /src/NewComponent.js)");
    if (!path) return;
    setProject((prev) => {
      if (prev.files[path]) {
        alert("File exists");
        return prev;
      }
      return {
        ...prev,
        files: {
          ...prev.files,
          [path]: { code: `export default function X(){ return <div>${path}</div> }` },
        },
      };
    });
    setSelectedFile(path);
  };

  const deleteFile = (path) => {
    if (!window.confirm("Delete " + path + "?")) return;
    setProject((prev) => {
      const files = { ...prev.files };
      delete files[path];
      return { ...prev, files };
    });
    setSelectedFile(Object.keys(project.files)[0] || "");
  };

  const renameFile = (path) => {
    const newPath = window.prompt("Rename to:", path);
    if (!newPath || newPath === path) return;
    setProject((prev) => {
      if (prev.files[newPath]) {
        alert("Target exists");
        return prev;
      }
      const files = { ...prev.files };
      files[newPath] = files[path];
      delete files[path];
      return { ...prev, files };
    });
    setSelectedFile(newPath);
  };

  const updateFile = (path, code) => {
    setProject((prev) => ({
      ...prev,
      files: {
        ...prev.files,
        [path]: { ...(prev.files[path] || {}), code },
      },
    }));
  };

  // Save / Load from server
  const saveToServer = async () => {
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(project),
      });
      if (!res.ok) throw new Error("Save failed");
      const json = await res.json();
      alert("Saved. projectId: " + json.projectId);
      setProject((prev) => ({ ...prev, projectId: json.projectId }));
    } catch (err) {
      console.error(err);
      alert("Failed to save to server");
    }
  };

  const loadFromServer = async () => {
    const id = window.prompt("Project ID to load:");
    if (!id) return;
    const res = await fetch("/api/projects/" + id);
    if (!res.ok) {
      alert("Not found");
      return;
    }
    const json = await res.json();
    setProject(json);
    setSelectedFile(Object.keys(json.files)[0] || "/src/App.js");
  };

  return (
    <div className="flex h-screen">
      {/* File Explorer */}
      <FileExplorer
        files={project.files}
        selected={selectedFile}
        onSelect={setSelectedFile}
        onCreate={createFile}
        onDelete={deleteFile}
        onRename={renameFile}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center px-4 py-2 border-b border-gray-200 bg-gray-50">
          <div className="font-bold text-gray-700">
            CipherStudio — {project.name}
          </div>
          <div className="flex items-center gap-2">
            <button
              className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
              onClick={() => {
                setProject(makeInitialProject());
                setSelectedFile("/src/App.js");
              }}
            >
              New Project
            </button>
            <button
              className="px-2 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
              onClick={saveToServer}
            >
              Save to Server
            </button>
            <button
              className="px-2 py-1 bg-green-600 text-white rounded hover:bg-green-700"
              onClick={loadFromServer}
            >
              Load from Server
            </button>
            <button
              className="px-2 py-1 bg-gray-300 rounded hover:bg-gray-400"
              onClick={() => {
                navigator.clipboard.writeText(project.projectId);
                alert("Copied projectId");
              }}
            >
              Copy ID
            </button>
            <label className="flex items-center gap-1 text-gray-700">
              Theme
              <select
                className="border border-gray-300 rounded px-1 py-0.5"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </select>
            </label>
          </div>
        </div>

        {/* Editor & Viewer */}
        <div className="flex flex-1">
          {/* Editor + Preview */}
          <div className="w-7/12 p-2">
            <EditorAndPreview
              files={project.files}
              activeFile={selectedFile}
              onFileChange={(code) => updateFile(selectedFile, code)}
              theme={theme}
              options={{ showTabs: true }}
            />
          </div>

          {/* Raw File Editor */}
          <div className="w-80 border-l border-gray-200 p-2 flex flex-col">
            <h4 className="font-semibold mb-2">{selectedFile}</h4>
            <textarea
              className="flex-1 w-full h-full p-2 border border-gray-300 rounded font-mono resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={project.files[selectedFile]?.code || ""}
              onChange={(e) => updateFile(selectedFile, e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
