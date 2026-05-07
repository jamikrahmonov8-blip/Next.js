import { ReduxTodo } from "@/components/redux-todo";
import ReduxProvider from "@/store/redux-provider";

function Redux() {
  return (
    <ReduxProvider>
      <ReduxTodo />
    </ReduxProvider>
  );
}

export default Redux;
