namespace Abank.Api.Models;

public class Project
{
    public int Id { get; set; }
    public required string Nombre { get; set; }
    public string? Descripcion { get; set; }
    public int OwnerId { get; set; }
    public User? Owner { get; set; }
    public ICollection<TaskItem> Tasks { get; set; } = new List<TaskItem>();
}
