package habsida.spring.boot_security.demo.configs;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;


@Configuration
@EnableWebSecurity
public class WebSecurityConfig {
    private final SuccessUserHandler successUserHandler;

    public WebSecurityConfig(SuccessUserHandler successUserHandler) {
        this.successUserHandler = successUserHandler;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                // Disable CSRF for clean REST + FETCH API test in local dev
                .csrf(csrf -> csrf.disable())
                .authorizeHttpRequests(auth -> auth
                        //1. Login page without authentication
                        .requestMatchers("/login").permitAll()
                        // 2. Most specific rules first: Restrict /admin and all subpaths to ADMIN
                        .requestMatchers("/admin", "/admin/**" , "/api/admin/**").hasRole("ADMIN")
                        // 3. Allow both USER and ADMIN to access /user and its subpaths
                        .requestMatchers("/user", "/user/**", "/api/user/**").hasAnyRole("USER", "ADMIN")
                        // 4. All other endpoints require authentication
                        .anyRequest().authenticated()
                )
                .formLogin(form -> form
                        .loginPage("/login").loginProcessingUrl("/login").successHandler(successUserHandler)
                    .permitAll()
                )
                .httpBasic(Customizer.withDefaults()) // Lets HTTP Client & Postman authenticate easily!
                .logout(logout -> logout.permitAll());
        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
