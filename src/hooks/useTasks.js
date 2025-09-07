import { useState, useEffect } from "react";
import { getTasks, saveTasks } from "../storage/taskStorage";

export const useTasks = (username) => {
  const [allTask, setAllTask] = useState([]);

  useEffect(() => {
    if (!username) return;
    (async () => {
      const stored = await getTasks(username);
      setAllTask(stored);
    })();
  }, [username]);

  useEffect(() => {
    if (!username) return;
    saveTasks(username, allTask);
  }, [allTask, username]);

  return [allTask, setAllTask];
};
