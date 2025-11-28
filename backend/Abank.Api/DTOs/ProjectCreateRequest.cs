using System.ComponentModel.DataAnnotations;

namespace Abank.Api.DTOs;

public class ProjectCreateRequest
{
    [Required]
    public required string Nombre { get; set; }
    public string? Descripcion { get; set; }
}
