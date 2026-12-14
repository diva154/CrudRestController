package habsida.spring.boot_security.demo.controller;

import habsida.spring.boot_security.demo.model.User;
import habsida.spring.boot_security.demo.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.security.Principal;

@RestController
@RequestMapping
public class UserRestController {

        private final UserService userService;

        public UserRestController(UserService userService) {
            this.userService = userService;
        }

        @GetMapping("/api/user")
        public ResponseEntity<User> getCurrentUser(Principal principal) {
            return userService.findByEmail(principal.getName())
                    .map(ResponseEntity::ok)
                    .orElseGet(() -> ResponseEntity.notFound().build());
        }
    }

