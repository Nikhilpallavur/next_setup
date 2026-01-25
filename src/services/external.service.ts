import { apiFetch } from "@/lib/auth/api";

export type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

export function getExternalTodos() {
  return apiFetch<Todo[]>({
    url: "https://jsonplaceholder.typicode.com/todos",
    auth: false, // bypass token
  });
}



  /* ---------- call like this ---------- */
//   const {
//     data: todos,
//     isLoading: todosLoading,
//   } = useQuery({
//     queryKey: ["external-todos"],
//     queryFn: getExternalTodos,
//   });