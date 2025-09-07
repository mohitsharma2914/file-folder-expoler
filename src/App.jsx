import { useEffect } from 'react'
import { fileData } from '../mock/data'
import { getRootElementId } from '../utils'
import { Actions, useFileExplorer } from '../context/FileContext'
import FileItem from '../components/FileItem'


function App() {

  const {state, dispatch} = useFileExplorer()


  useEffect(() => {
    const root = getRootElementId(fileData)
    dispatch({type: Actions.SET_ROOT_ID, payload: {id : root}})
    dispatch({type: Actions.SET_FILE_DATA, payload: fileData})
  }, [])

  return (
    <>
      <div className="wrapper">
        <h1>File Explorer</h1>

        <div className='explorer-view'>
            {state.rootId && <FileItem  id={state.rootId} />}
        </div>
      </div>
    </>
  )
}

export default App
