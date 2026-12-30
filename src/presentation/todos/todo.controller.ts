import { Request, Response } from 'express';

const todos = [
  { id: 1, text: 'Buy milk', createdAt: new Date() },
  { id: 2, text: 'Buy bread', createdAt: new Date() },
  { id: 3, text: 'Buy butter', createdAt: new Date() },
];

export class TodoController {
  constructor() { }

  public getTodos = (req: Request, res: Response) => {
    return res.json(todos);
  }

  public getTodoById = (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'Invalid ID' });

    const todo = todos.find(todo => todo.id === id);

    if (!todo) return res.status(404).json({ error: `TODO with id: ${id} not found` });
    return res.json(todo);
  }

  public createTodo = (req: Request, res: Response) => {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'Text property is required' });

    const newTodo = {
      id: todos.length + 1,
      text,
      createdAt: new Date(),
    }
    todos.push(newTodo);
    return res.json({ message: 'TODO Created', data: newTodo });
  }

  public updateTodo = (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'Invalid ID' });

    const todo = todos.find(todo => todo.id === id);
    if (!todo) return res.status(404).json({ error: `TODO with id: ${id} not found` });

    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'Text property is required' });

    //! Referencia
    todo.text = text;

    return res.json({ message: 'TODO Updated', data: todo });
  }

  public deleteTodo = (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'Invalid ID' });

    const todoToDelete = todos.find(todo => todo.id === id);
    if (!todoToDelete) return res.status(404).json({ error: `TODO with id: ${id} not found` });

    todos.splice(todos.indexOf(todoToDelete), 1);
    return res.json({ message: 'TODO Deleted', data: todoToDelete });
  }
}