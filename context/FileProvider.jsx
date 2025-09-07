import React from 'react'
import { Actions, FileContext } from './FileContext'
import { useReducer } from 'react'
import { AddNewDir, deleteDir } from '../utils'

function reducer(state, action) {
    switch(action.type) {
        case Actions.SET_ROOT_ID : {
            return {
                ...state,
                rootId: action.payload.id
            }
        }
        case Actions.SET_FILE_DATA: {
            return {
                ...state,
                fileList: action.payload
            }
        }
        case Actions.ADD_NEW_DIR: {
            const {type, id, name} = action.payload;
            const newList = AddNewDir(state.fileList, type, id, name);
            console.log(newList)
            return {
                ...state,
                fileList: newList
            }
        }
        case Actions.DELETE_DIR: {
            const {id} = action.payload
            const newList = deleteDir(state.fileList, id)
            return {
                ...state,
                fileList: newList
            }
        }
    }
}

export default function FileProvider({children}) {

    const [state, dispatch] = useReducer(reducer, {
        fileList: null,
        rootId: null,
    })

    const handleAddNewDir = (type, id, name) => {
        dispatch({type: Actions.ADD_NEW_DIR, payload: {type, id, name}})
    }

    const handleDeleteDir = (id) => {
        dispatch({type: Actions.DELETE_DIR, payload: {id}})
    }

    console.log(state.fileList)

  return (
    <FileContext.Provider value={{state, dispatch, handleAddNewDir, handleDeleteDir}}>
        {children}
    </FileContext.Provider>
  )
}
