package mj.taskbuddy.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import mj.taskbuddy.domain.Task;
import mj.taskbuddy.domain.TaskPriority;

import java.time.LocalDate;

public record TaskCreateRequest(
        @NotBlank(message = "Title is required")
        @Size(min = 3, max = 100, message = "Title must be between 3 and 100 characters")
        String title,

        @Size(max = 500, message = "Description cannot exceed 500 characters")
        String description,

        TaskPriority priority,

        LocalDate dueDate
) {
    public TaskCreateRequest {
        if (priority == null) priority = TaskPriority.MEDIUM;
    }

    public Task toEntity() {
        return Task.builder()
                .title(title)
                .description(description)
                .priority(priority)
                .dueDate(dueDate)
                .build();
    }
}
