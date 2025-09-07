import { useContext } from "react";
import { createContext } from "react";

export const FileContext = createContext(null);

export const useFileExplorer = () => useContext(FileContext)

export const DirType = {
    Folder: 'folder',
    File: 'file',
}

export const Actions = {
    SET_ROOT_ID: 1,
    SET_FILE_DATA: 2,
    ADD_NEW_DIR: 3,
    DELETE_DIR: 4
}