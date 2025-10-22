export interface Task {
    id: string;
    title: string;
    descrition?: string;
    priority: 'high' | 'medium' | 'low';
    status: 'pending' | 'in-progress' | 'completed';
    deuDate: Date;
    createdAt: Date;
    completedAt?: Date;
    category: TaskCategory;
}

export enum TaskCategory {
    WORK = 'work',
    PERSONAL = 'personal',
    HEALTH = 'health',
    LEARNING = 'learning',
    OTHER = 'other',
}

export interface TaskStats {
    total: number;
    completed: number;
    pending: number;
    completionRate: number;
    byCategory: Record<TaskCategory, number>;
    averageCompletionTime: number;
}