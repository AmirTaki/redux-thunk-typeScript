
import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import type { StoreRoot } from './store'
import type { AppDisptach } from './store'
import { useEffect } from 'react'
import getPosts from './store/actions/action-creators/postActions'

function App() {

  const {data, error, loading} =  useSelector((state: StoreRoot) => state.posts)
  console.log(error)
  const dispatch =useDispatch<AppDisptach>()

  useEffect(() => {
    dispatch(getPosts())
  }, [dispatch])

  if(loading) {return <div className='text-blue-500'>please wait</div>}
  else if(error) {return <div className='text-red-800'>api fetch</div>}

  return (
    <div className="text-rose-400">
      {data?.map((item) => {
        return(
          <div className='flex flex-col' key = {item.id} >
            <li>{item.title}</li>
            <p>{item.body}</p>
            <hr />
          </div>
        )
      })}
    </div>
  )
}

export default App

// npm i redux react-redux redux-thunk @redux-devtools/extension