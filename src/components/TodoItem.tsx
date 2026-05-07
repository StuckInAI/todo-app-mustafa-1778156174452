import { useState, useRef, useEffect } from 'react';
import { Trash2, Pencil, Check, X } from 'lucide-react';
import clsx from 'clsx';
import { Todo } from '@/types';
import styles from './TodoItem.module.css';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  const handleEditSubmit = () => {
    if (editValue.trim()) {
      onEdit(todo.id, editValue);
    } else {
      setEditValue(todo.text);
    }
    setEditing(false);
  };

  const handleEditCancel = () => {
    setEditValue(todo.text);
    setEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleEditSubmit();
    if (e.key === 'Escape') handleEditCancel();
  };

  return (
    <li className={clsx(styles.item, todo.completed && styles.completed)}>
      <button
        className={clsx(styles.checkbox, todo.completed && styles.checkboxChecked)}
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
      >
        {todo.completed && <Check size={13} strokeWidth={3} />}
      </button>

      {editing ? (
        <div className={styles.editWrapper}>
          <input
            ref={inputRef}
            className={styles.editInput}
            value={editValue}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleEditSubmit}
          />
          <button
            className={clsx(styles.iconBtn, styles.confirmBtn)}
            onMouseDown={(e: React.MouseEvent<HTMLButtonElement>) => e.preventDefault()}
            onClick={handleEditSubmit}
            aria-label="Confirm edit"
          >
            <Check size={15} strokeWidth={2.5} />
          </button>
          <button
            className={clsx(styles.iconBtn, styles.cancelBtn)}
            onMouseDown={(e: React.MouseEvent<HTMLButtonElement>) => e.preventDefault()}
            onClick={handleEditCancel}
            aria-label="Cancel edit"
          >
            <X size={15} strokeWidth={2.5} />
          </button>
        </div>
      ) : (
        <>
          <span
            className={styles.text}
            onDoubleClick={() => { setEditing(true); setEditValue(todo.text); }}
            title="Double-click to edit"
          >
            {todo.text}
          </span>
          <div className={styles.actions}>
            <button
              className={clsx(styles.iconBtn, styles.editBtn)}
              onClick={() => { setEditing(true); setEditValue(todo.text); }}
              aria-label="Edit todo"
            >
              <Pencil size={15} />
            </button>
            <button
              className={clsx(styles.iconBtn, styles.deleteBtn)}
              onClick={() => onDelete(todo.id)}
              aria-label="Delete todo"
            >
              <Trash2 size={15} />
            </button>
          </div>
        </>
      )}
    </li>
  );
}
