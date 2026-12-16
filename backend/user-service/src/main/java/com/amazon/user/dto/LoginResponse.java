
package com.amazon.user.dto;

public class LoginResponse {

    private Long id;
    private String name;
    private String email;
    private String status;
    private String message;

    public LoginResponse() {
    }

    public LoginResponse(Long id, String name, String email,
                         String status, String message) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.status = status;
        this.message = message;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public String getStatus() {
        return status;
    }

    public String getMessage() {
        return message;
    }
}
