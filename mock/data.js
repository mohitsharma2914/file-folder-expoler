import { DirType } from "../context/FileContext";

export const fileData = {
  1: {
    id: 1,
    name: "root",
    type: DirType.Folder,
    parent: null,
    children: [2, 3, 6],
  },
  2: {
    id: 2,
    name: "components",
    type: DirType.Folder,
    parent: 1,
    children: [],
  },
  3: {
    id: 3,
    name: "Assets",
    type: DirType.Folder,
    parent: 1,
    children: [4],
  },
  4: {
    id: 4,
    name: "Css",
    type: DirType.Folder,
    parent: 3,
    children: [5],
  },
  5: {
    id: 5,
    name: "style.css",
    type: DirType.File,
    parent: 4,
    children: [],
  },
  6: {
    id: 6,
    name: "main.jsx",
    type: DirType.File,
    parent: 1,
    children: [],
  },
};
