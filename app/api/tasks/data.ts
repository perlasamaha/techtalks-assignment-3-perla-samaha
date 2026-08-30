export interface Task {
  id: number;
  title: string;
  completed: boolean;
}

export let tasks = [
  {
    id: 1,
    title: "Review Route Handlers",
    completed: false,
  },
  {
    id: 2,
    title: "Practice Route Handlers",
    completed: true,
  },
  {
    id: 3,
    title: "Practice API exercises",
    completed: false,
  },
];