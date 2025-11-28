namespace Abank.Api.Models;

public class TaskItem
{
    public int Id { get; set; }
    public required string Titulo { get; set; }
    public required string Estado { get; set; }
    public int ProjectId { get; set; }
    public Project? Project { get; set; }
}
