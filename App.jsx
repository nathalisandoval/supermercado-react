import React, { useState, useEffect } from 'react'
import './App.css'

export default function App() {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem('supermercado_items')
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  const [name, setName] = useState('')
  const [qty, setQty] = useState(1)
  const [editingId, setEditingId] = useState(null)
  const [editName, setEditName] = useState('')
  const [editQty, setEditQty] = useState(1)

  useEffect(() => {
    localStorage.setItem('supermercado_items', JSON.stringify(items))
  }, [items])

  const handleAdd = (e) => {
    e.preventDefault()
    if (name.trim() === '') return
    const newItem = { id: Date.now(), name: name.trim(), qty: Number(qty) || 1 }
    setItems(prev => [...prev, newItem])
    setName('')
    setQty(1)
  }

  const handleDelete = (id) => {
    if (!window.confirm('¿Eliminar este elemento?')) return
    setItems(prev => prev.filter(item => item.id !== id))
    if (editingId === id) cancelEdit()
  }

  const startEdit = (item) => {
    setEditingId(item.id)
    setEditName(item.name)
    setEditQty(item.qty)
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditName('')
    setEditQty(1)
  }

  const saveEdit = (id) => {
    if (editName.trim() === '') return
    setItems(prev =>
      prev.map(it =>
        it.id === id
          ? { ...it, name: editName.trim(), qty: Number(editQty) || 1 }
          : it
      )
    )
    setEditingId(null)
  }

  return (
    <div className="container">
      <h1>Lista de Supermercado</h1>

      <form className="form" onSubmit={handleAdd}>
        <input
          className="input"
          placeholder="Nombre del producto"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="input qty"
          type="number"
          min="1"
          value={qty}
          onChange={(e) => setQty(e.target.value)}
        />
        <button className="btn primary" type="submit">Añadir</button>
      </form>

      <ul className="list">
        {items.length === 0 ? (
          <p className="empty">La lista está vacía. Añade tu primer producto.</p>
        ) : (
          items.map(item => (
            <li key={item.id} className="list-item">
              {editingId === item.id ? (
                <>
                  <input
                    className="input"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                  />
                  <input
                    className="input qty"
                    type="number"
                    min="1"
                    value={editQty}
                    onChange={(e) => setEditQty(e.target.value)}
                  />
                  <div className="actions">
                    <button className="btn primary" onClick={() => saveEdit(item.id)}>Guardar</button>
                    <button className="btn" onClick={cancelEdit}>Cancelar</button>
                  </div>
                </>
              ) : (
                <>
                  <div className="item-info">
                    <span className="item-name">{item.name}</span>
                    <span className="item-qty">x{item.qty}</span>
                  </div>
                  <div className="actions">
                    <button className="btn" onClick={() => startEdit(item)}>Editar</button>
                    <button className="btn danger" onClick={() => handleDelete(item.id)}>Eliminar</button>
                  </div>
                </>
              )}
            </li>
          ))
        )}
      </ul>
    </div>
  )
}
