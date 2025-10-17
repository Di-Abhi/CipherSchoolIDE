import React from 'react'

const FileExplorer = ({
    files={},
    selected,
    onSelect,
    onCreate,
    onDelete,
    onRename
}) => {
    const fileList = Object.keys(files);
  return (
    <div className="w-64 h-screen border-r border-gray-200 bg-gray-50 p-4 flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-700">📁 Files</h3>
        <button
          onClick={onCreate}
          className="bg-blue-600 text-white text-sm px-3 py-1.5 rounded-lg hover:bg-blue-700 transition"
        >
          + New
        </button>
      </div>

      {/* File List */}
      <ul className="flex-1 overflow-y-auto space-y-2">
        {fileList.length === 0 ? (
          <p className="text-sm text-gray-500 text-center mt-6">
            No files yet. Click “New” to create one.
          </p>
        ) : (
          fileList.map((filename) => (
            <li
              key={filename}
              className={`p-3 rounded-lg cursor-pointer transition-colors ${
                filename === selected
                  ? "bg-blue-100 border border-blue-300"
                  : "hover:bg-gray-100"
              }`}
            >
              {/* File Name */}
              <div
                onClick={() => onSelect(filename)}
                className="font-medium text-gray-800"
              >
                {filename}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-2">
                <button
                  onClick={() => onRename(filename)}
                  className="text-xs text-blue-600 hover:underline"
                >
                  ✏️ Rename
                </button>
                <button
                  onClick={() => onDelete(filename)}
                  className="text-xs text-red-600 hover:underline"
                >
                  🗑️ Delete
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  )
}

export default FileExplorer
