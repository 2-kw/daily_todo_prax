package project.dailytodoprac.model.command;

import java.time.LocalTime;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public class UpdateTodoCommand {
    /**
     * 할 일 id
     */
    private final Long id;
    /**
     * 할 일 제목
     */
    private final String title;
    /**
     * 할 일 시간
     */
    private final LocalTime todoTime;
}
