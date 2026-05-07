import TodoInput from '@/components/TodoInput';
import TodoList from '@/components/TodoList';
import TodoFooter from '@/components/TodoFooter';
import { useTodos } from '@/hooks/useTodos';
import styles from './TodoPage.module.css';

export default function TodoPage() {
  const {
    todos,
    filteredTodos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    toggleAll,
    activeCount,
    completedCount,
  } = useTodos();

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>My Todos</h1>
          <p className={styles.subtitle}>
            {activeCount === 0 && todos.length > 0
              ? 'All done! 🎉'
              : `${activeCount} task${activeCount !== 1 ? 's' : ''} remaining`}
          </p>
        </header>

        <div className={styles.card}>
          <TodoInput onAdd={addTodo} />

          {todos.length > 0 && (
            <div className={styles.toggleAllRow}>
              <button
                className={styles.toggleAllBtn}
                onClick={toggleAll}
                title="Toggle all"
              >
                {activeCount === 0 ? 'Uncheck all' : 'Check all'}
              </button>
            </div>
          )}

          <TodoList
            todos={filteredTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
          />

          {todos.length > 0 && (
            <TodoFooter
              activeCount={activeCount}
              completedCount={completedCount}
              filter={filter}
              onFilterChange={setFilter}
              onClearCompleted={clearCompleted}
            />
          )}
        </div>
      </div>
    </div>
  );
}
