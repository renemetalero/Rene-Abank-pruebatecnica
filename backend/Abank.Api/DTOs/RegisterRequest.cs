using System.ComponentModel.DataAnnotations;

namespace Abank.Api.DTOs;

public class RegisterRequest
{
    [Required]
    [EmailAddress]
    public required string Email { get; set; }

    [Required]
    public required string Password { get; set; }

    public string Role { get; set; } = "user";
}
