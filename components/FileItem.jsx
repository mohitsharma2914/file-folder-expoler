import { useState } from "react";
import { DirType, useFileExplorer } from "../context/FileContext";
import { useRef } from "react";

export default function FileItem({ id }) {
  const { state, handleAddNewDir, handleDeleteDir } = useFileExplorer();

  const [add, setAdd] = useState(false);
  const [dirName, setDirName] = useState("");
  const [visible, setVisible] = useState(false);
  const item = state.fileList[id];
  const icon = item.type === "folder" ? "📁" : "📄";
  const typeRef = useRef(null);

  const handleAdd = (type, val) => {
    typeRef.current = type;
    setAdd(val);
  };

  const onCancelAdd = () => {
    typeRef.current = null;
    setDirName("");
    setAdd(false);
  };

  const handleAddDir = () => {
    handleAddNewDir(typeRef.current, id, dirName);
    handleAdd(null, false);
    setDirName("");
  };

  const handleExpand = () => {
    if(item.children) {
     setVisible((prev) => !prev);
    }
  };
  return (
    <>
      <div className="item-wrapper">
        <div className="item" onClick={handleExpand}>
        { (item.type=== DirType.Folder && !!item.children.length) && <span style={{width: '16px'}}>{visible ? '-' : '+'}</span>}
          <span>{icon}</span>
          <span className="item-name">{item.name}</span>
        </div>
        <div className="item-actions">
          {item.type === "folder" && (
            <>
              <button title="Folder" onClick={() => handleAdd(DirType.Folder, true)}>
                🗂️
              </button>
              <button title="File" onClick={() => handleAdd(DirType.File, true)}>🗄️</button>
            </>
          )}
          {item.id !== state.rootId && <button onClick={() => handleDeleteDir(id)} title="Delete">🚮</button>}
        </div>
      </div>
      {add && (
        <div className="add-file">
          <input
            placeholder="Add"
            autoFocus
            value={dirName}
            onChange={(e) => setDirName(e.target.value)}
          />
          <div className="item-actions">
            <>
              <button onClick={() => handleAddDir()}>✅</button>
              <button onClick={() => onCancelAdd()}>❌</button>
            </>
          </div>
        </div>
      )}
      {visible && (
        <div className="children">
          {item.children &&
            item.children.map((childId) => (
              <FileItem key={childId} id={childId} />
            ))}
        </div>
      )}
    </>
  );
}
