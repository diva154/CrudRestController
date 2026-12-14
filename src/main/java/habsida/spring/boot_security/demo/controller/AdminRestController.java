package habsida.spring.boot_security.demo.controller;

import habsida.spring.boot_security.demo.UserNotFoundException;
import habsida.spring.boot_security.demo.dto.UserRequestDto;
import habsida.spring.boot_security.demo.model.Role;
import habsida.spring.boot_security.demo.model.User;
import habsida.spring.boot_security.demo.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;


@RestController
@RequestMapping("/api/admin")
public class AdminRestController {

    private final UserService userService;


    public AdminRestController(UserService userService) {
        this.userService = userService;
    }

    //1. Get all users from the admin table
    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }
    //2. Get single user by ID(for edit / delete modals)
    @GetMapping("/users/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Long id){
        try {
            return ResponseEntity.ok(userService.getUserById(id));
        } catch (UserNotFoundException e) {
            return ResponseEntity.notFound().build();
        }
    }
    // 3. Get all roles (already in UserService!)
    @GetMapping("/roles")
    public ResponseEntity<List<Role>> getAllRoles() {
        return ResponseEntity.ok(userService.getAllRoles());
    }
    //4. Create new User(New User form Submission)
    @PostMapping("/users")
    public ResponseEntity<User> createUser(@RequestBody UserRequestDto dto){
        User user = mapDtoToUser(dto);
        userService.saveUser(user, dto.getRoleIds());
        return ResponseEntity.status(HttpStatus.CREATED).body(user);
    }
    //5.Update an existing user (Edit model submission)
    @PutMapping("/users/{id}")
    public ResponseEntity<User> updateUser(@PathVariable long id, @RequestBody UserRequestDto dto) {
        try {
            User user = mapDtoToUser(dto);
            user.setId(id);
            userService.updateUser(user, dto.getRoleIds());
            return ResponseEntity.ok(userService.getUserById(id));
        } catch (UserNotFoundException e) {
            return ResponseEntity.notFound().build();
        }
    }
    //6.Delete user (Delete modal confirmation)
    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable long id){
        userService.deleteUser(id);
        return ResponseEntity.noContent().build();
    }
    private User mapDtoToUser(UserRequestDto dto){
        User user = new User();
        user.setFirstName(dto.getFirstName());
        user.setLastName(dto.getLastName());
        user.setAge(dto.getAge());
        user.setEmail(dto.getEmail());
        user.setPassword(dto.getPassword());
        return user;
    }
}
