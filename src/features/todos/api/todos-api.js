const storageKey = "todoapp:todos";

const initialTodos = [
    {id: crypto.randomUUID(), text: "Learn React"},
    {id: crypto.randomUUID(), text: "Learn React Router"},
    {id: crypto.randomUUID(), text: "Learn Next.js"},
];

export function fetchTodos() {
    const json = localStorage.getItem(storageKey);
    if (json) {
        return JSON.parse(json);  
    } else {
        localStorage.setItem(storageKey, JSON.stringify(initialTodos));
        return initialTodos;
    }
}

export function addTodo(text) {
    if (!text || text.trim().length === 0) return;
    const json = localStorage.getItem(storageKey);
    let todos = json ? JSON.parse(json) : [];
    if (todos && todos.find((todo) => todo.text === text)) return;
    todos = [...(todos || []), {id: crypto.randomUUID(), text}];
    localStorage.setItem(storageKey, JSON.stringify(todos));
}

export function deleteTodo(id) {
    let json = localStorage.getItem(storageKey);
    let todos = json ? JSON.parse(json) : [];
    todos = todos.filter((todo) => todo.id !== id);
    localStorage.setItem(storageKey, JSON.stringify(todos));
}

export function updateTodo(id, text) {
    let json = localStorage.getItem(storageKey);
    let todos = json ? JSON.parse(json) : [];
    todos = todos.reduce((curr, acc) => {
        if (acc.id === id) {
            acc.text = text;
        }
        curr.push(acc);
        return curr;
    }, []);
    localStorage.setItem(storageKey, JSON.stringify(todos));
}