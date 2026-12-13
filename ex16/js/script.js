"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const todoFormEl = document.getElementById("todo-form");
    const todoInputEl = document.getElementById("todo-input");
    const formFeedbackEl = document.getElementById("form-feedback");
    const todoListEl = document.getElementById("todo-list");
    const todoCountEl = document.getElementById("todo-count");

    const STORAGE_KEY = "cse122_ex16_todos";

    /** @type {Array<{id: number, text: string, done: boolean}>} */
    const DEFAULT_TODOS = [
        { id: 1, text: "Đọc chương HTML5 cơ bản", done: true },
        { id: 2, text: "Làm bài tập CSS Grid", done: false },
        { id: 3, text: "Quay video OBS nộp bài", done: false }
    ];

    /**
     * Loads persisted tasks from localStorage, falling back to default items.
     * @returns {Array<{id: number, text: string, done: boolean}>}
     */
    function loadTodos() {
        try {
            const raw = window.localStorage.getItem(STORAGE_KEY);
            if (!raw) {
                return DEFAULT_TODOS.map((item) => ({ ...item }));
            }
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) {
                return parsed.filter(
                    (item) =>
                        item &&
                        typeof item.id === "number" &&
                        typeof item.text === "string" &&
                        typeof item.done === "boolean"
                );
            }
        } catch {
            // Fall back gracefully when localStorage is unavailable
        }
        return DEFAULT_TODOS.map((item) => ({ ...item }));
    }

    /**
     * Persists the current task array to localStorage.
     * @param {Array<{id: number, text: string, done: boolean}>} items
     */
    function saveTodos(items) {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        } catch {
            // Ignore storage quota or privacy-mode errors
        }
    }

    let todos = loadTodos();

    /**
     * Updates the remaining incomplete task counter in the footer.
     */
    function updateRemainingCount() {
        const remaining = todos.filter((item) => !item.done).length;
        todoCountEl.textContent = `Còn ${remaining} việc chưa hoàn thành`;
    }

    /**
     * Builds a single semantic <li> element for a task without innerHTML.
     * @param {{id: number, text: string, done: boolean}} todo
     * @returns {HTMLLIElement}
     */
    function createTodoElement(todo) {
        const li = document.createElement("li");
        li.className = todo.done ? "todo-item done" : "todo-item";
        li.dataset.id = String(todo.id);

        const toggleBtn = document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.className = "todo-toggle";
        toggleBtn.dataset.action = "toggle";
        toggleBtn.setAttribute("aria-pressed", String(todo.done));

        const checkBox = document.createElement("span");
        checkBox.className = "todo-check";
        checkBox.setAttribute("aria-hidden", "true");

        const textSpan = document.createElement("span");
        textSpan.className = "todo-text";
        textSpan.textContent = todo.text;

        toggleBtn.appendChild(checkBox);
        toggleBtn.appendChild(textSpan);

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "btn-delete";
        deleteBtn.dataset.action = "delete";
        deleteBtn.setAttribute("aria-label", `Xoá công việc: ${todo.text}`);
        deleteBtn.textContent = "Xoá";

        li.appendChild(toggleBtn);
        li.appendChild(deleteBtn);

        return li;
    }

    /**
     * Renders the complete task list using a DocumentFragment and updates the counter.
     */
    function renderTodos() {
        const fragment = document.createDocumentFragment();

        if (todos.length === 0) {
            const emptyLi = document.createElement("li");
            emptyLi.className = "todo-empty";
            emptyLi.textContent = "Chưa có công việc nào. Hãy thêm việc mới ở phía trên!";
            fragment.appendChild(emptyLi);
        } else {
            todos.forEach((todo) => {
                fragment.appendChild(createTodoElement(todo));
            });
        }

        todoListEl.replaceChildren(fragment);
        updateRemainingCount();
    }

    /**
     * Adds a new task to the state array and re-renders the list.
     * @param {string} rawText
     */
    function addTodo(rawText) {
        const trimmed = rawText.trim();
        if (!trimmed) {
            formFeedbackEl.textContent = "Vui lòng nhập nội dung công việc trước khi thêm.";
            todoInputEl.focus();
            return;
        }

        const nextId = todos.reduce((maxId, item) => Math.max(maxId, item.id), 0) + 1;
        todos.push({
            id: nextId,
            text: trimmed,
            done: false
        });

        formFeedbackEl.textContent = "";
        saveTodos(todos);
        renderTodos();

        todoInputEl.value = "";
        todoInputEl.focus();
    }

    /**
     * Toggles the completion state of a task by ID.
     * @param {number} id
     */
    function toggleTodo(id) {
        todos = todos.map((item) =>
            item.id === id ? { ...item, done: !item.done } : item
        );
        saveTodos(todos);
        renderTodos();
    }

    /**
     * Removes a task by ID from the state array.
     * @param {number} id
     */
    function deleteTodo(id) {
        todos = todos.filter((item) => item.id !== id);
        saveTodos(todos);
        renderTodos();
    }

    todoFormEl.addEventListener("submit", (event) => {
        event.preventDefault();
        addTodo(todoInputEl.value);
    });

    todoInputEl.addEventListener("input", () => {
        if (formFeedbackEl.textContent) {
            formFeedbackEl.textContent = "";
        }
    });

    todoListEl.addEventListener("click", (event) => {
        const actionBtn = event.target.closest("button[data-action]");
        if (!actionBtn) {
            return;
        }

        const listItem = actionBtn.closest("li.todo-item");
        if (!listItem) {
            return;
        }

        const id = Number(listItem.dataset.id);
        const action = actionBtn.dataset.action;

        if (action === "toggle") {
            toggleTodo(id);
        } else if (action === "delete") {
            deleteTodo(id);
        }
    });

    renderTodos();
});
