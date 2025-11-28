using System.ComponentModel.DataAnnotations;

namespace Abank.Api.DTOs;

public class TaskCreateRequest
{
    [Required]
    public required string Titulo { get; set; }

    [Required]
    public required string Estado { get; set; }
}
