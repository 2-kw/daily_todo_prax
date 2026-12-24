package project.dailytodoprac.config;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.context.annotation.Configuration;

@Configuration
@MapperScan("project.dailytodoprac.dao")
public class MyBatisConfig {
}
