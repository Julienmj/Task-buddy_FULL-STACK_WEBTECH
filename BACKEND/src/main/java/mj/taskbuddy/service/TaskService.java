package mj.taskbuddy.service;

import mj.taskbuddy.domain.Task;
import mj.taskbuddy.domain.TaskStatus;

import java.util.List;
import java.util.Optional;

public interface TaskService {
    List<Task> findAll();
    Optional<Task> findById(Long id);
    Task create(Task task);
    Task updateStatus(Long id, TaskStatus status);
    Task update(Long id, Task task);
    void delete(Long id);
}
