export const MOCK_USERS = [
    {
        id: 1,
        username: 'student',
        email: 'student@taskbuddy.edu',
        password: '123', // In real app, this would be hashed
        roles: ['student'],
        preferences: { highContrast: false, fontSize: 'medium' }
    },
    {
        id: 2,
        username: 'parent',
        email: 'parent@taskbuddy.home',
        password: '123',
        roles: ['parent'],
        preferences: { highContrast: true, fontSize: 'large' }
    }
]

export const MOCK_TASKS = [
    {
        id: 101,
        title: 'Complete Math Assignment',
        description: 'Chapter 5 exercises 1-10',
        status: 'TODO',
        priority: 'HIGH',
        dueDate: '2024-12-01',
        ownerId: 1,
        category: 'Study'
    },
    {
        id: 102,
        title: 'Grocery Shopping',
        description: 'Buy milk, eggs, and bread',
        status: 'IN_PROGRESS',
        priority: 'MEDIUM',
        dueDate: '2024-11-20',
        ownerId: 2,
        category: 'Shopping'
    }
]

export function initializeMockData() {
    if (!localStorage.getItem('taskbuddy_users')) {
        localStorage.setItem('taskbuddy_users', JSON.stringify(MOCK_USERS))
    }
    if (!localStorage.getItem('taskbuddy_tasks')) {
        localStorage.setItem('taskbuddy_tasks', JSON.stringify(MOCK_TASKS))
    }
}
