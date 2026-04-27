package mj.taskbuddy.web;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import mj.taskbuddy.domain.Task;
import mj.taskbuddy.domain.TaskStatus;
import mj.taskbuddy.dto.TaskCreateRequest;
import mj.taskbuddy.repository.UserRepository;
import mj.taskbuddy.service.TaskService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    private final TaskService taskService;
    private final UserRepository userRepository;

    @GetMapping
    public ResponseEntity<List<Task>> getAll() {
        return ResponseEntity.ok(taskService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Task> getOne(@PathVariable Long id) {
        return taskService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Task> create(@Valid @RequestBody TaskCreateRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(taskService.create(request.toEntity()));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Task> update(@PathVariable Long id, @RequestBody Task task) {
        return ResponseEntity.ok(taskService.update(id, task));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Task> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        TaskStatus status = TaskStatus.valueOf(body.get("status").toUpperCase());
        return ResponseEntity.ok(taskService.updateStatus(id, status));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        taskService.delete(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/share")
    public ResponseEntity<?> share(@PathVariable Long id, @RequestBody java.util.Map<String, String> body) {
        String username = body.get("username");
        boolean exists = userRepository.existsByUsername(username);
        if (!exists) {
            return ResponseEntity.status(404).body(java.util.Map.of("message", "User not found"));
        }
        return ResponseEntity.ok(java.util.Map.of("message", "Task shared with " + username));
    }
}
