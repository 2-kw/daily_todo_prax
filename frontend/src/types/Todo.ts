export type Todo = {
    id: number;
    title: string;
    completed: boolean;
    todoDate: string;
    todoTime: string | null;
};

export type CreateTodoRequest = {
    title: string;
    todoDate: string;
    todoTime: string | null;
};

export type UpdateTodoRequest = {
    title: string;
    todoTime: string | null;
};

export type CalendarSummary = {
    todoDate: string;
    totalCount: number;
    completedCount: number;
};