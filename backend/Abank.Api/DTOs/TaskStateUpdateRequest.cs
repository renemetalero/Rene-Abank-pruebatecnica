using System.ComponentModel.DataAnnotations;

namespace Abank.Api.DTOs;

public class TaskStateUpdateRequest
{
    [Required]
    public required string Estado { get; set; }
}
