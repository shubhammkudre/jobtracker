
package com.example.jobtracker.controller;

import com.example.jobtracker.Repository.UserRepository;
import com.example.jobtracker.model.AppUser;
import com.example.jobtracker.service.JwtService;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

	public record RegisterRequest(@NotBlank @Email String email, @NotBlank @Size(min = 8) String password) {
	}

	public record LoginRequest(@NotBlank @Email String email, @NotBlank String password) {
	}

	public record TokenResponse(String token) {
	}

	private final UserRepository users;
	private final PasswordEncoder encoder;
	private final JwtService jwtService;

	public AuthController(UserRepository users, PasswordEncoder encoder, JwtService jwtService) {

		this.users = users;
		this.encoder = encoder;
		this.jwtService = jwtService;
	}

	@PostMapping("/register")
	@ResponseStatus(HttpStatus.CREATED)
	public String register(@Valid @RequestBody RegisterRequest request) {

		String email = request.email().trim().toLowerCase();

		if (users.findByEmail(email).isPresent()) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "Email already registered");
		}

		AppUser user = new AppUser();
		user.setEmail(email);
		user.setPasswordHash(encoder.encode(request.password()));

		users.save(user);

		return "Registered successfully";
	}

	@PostMapping("/login")
	public TokenResponse login(@Valid @RequestBody LoginRequest request) {

		String email = request.email().trim().toLowerCase();

		System.out.println("LOGIN REQUEST RECEIVED");
		System.out.println("Checking user: " + email);

		AppUser user = users.findByEmail(email).orElseThrow(() -> {
			System.out.println("USER NOT FOUND");

			return new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password");
		});

		System.out.println("USER FOUND");

		if (!encoder.matches(request.password(), user.getPasswordHash())) {

			System.out.println("PASSWORD MISMATCH");

			throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password");
		}

		System.out.println("LOGIN SUCCESSFUL");

		String token = jwtService.generateToken(user.getEmail());

		return new TokenResponse(token);
	}
}