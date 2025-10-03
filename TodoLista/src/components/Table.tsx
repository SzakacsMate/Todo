import React, { useContext, useState } from 'react'
import { TableContext } from '../App'

const Tables = () => {
  const tableContext = useContext(TableContext)
  const [filter, setFilter] = useState<'all' | 'finished' | 'unfinished'>('all')

  const todos = tableContext.tableText.map((text, i) => ({
    text,
    finished: tableContext.finished[i],
    idx: i,
  }))

  const filteredTodos = todos.filter(todo => {
    if (filter === 'all') return true
    if (filter === 'finished') return todo.finished
    if (filter === 'unfinished') return !todo.finished
  })

  return (
    <div>
      <div>
        <button onClick={() => setFilter('all')}>Összes</button>
        <button onClick={() => setFilter('unfinished')}>Nincs kész</button>
        <button onClick={() => setFilter('finished')}>Kész</button>
      </div>
      {filteredTodos.map(todo => (
        <div key={todo.idx}>
          <input
            type="checkbox"
            checked={todo.finished}
            onChange={() => tableContext.toggleFinished && tableContext.toggleFinished(todo.idx)}
          />
          <label>{todo.text}</label>
        </div>
      ))}
    </div>
  )
}

export default Tables