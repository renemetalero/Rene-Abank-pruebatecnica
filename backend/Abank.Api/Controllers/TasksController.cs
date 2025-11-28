using System.Security.Claims;
using Abank.Api.Data;
using Abank.Api.DTOs;
using Abank.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Abank.Api.Controllers;

[ApiController]
[Route("api")]
[Authorize]
public class TasksController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public TasksController(ApplicationDbContext context)
    {
        _context = context;
    }

    [HttpGet("projects/{projectId:int}/tasks")]
    public async Task<IActionResult> GetTasks(int projectId)
    {
        var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier) ?? "0");
        var ownsProject = await _context.Projects.AnyAsync(p => p.Id == projectId && p.OwnerId == userId);
        if (!ownsProject)
        {
            return Forbid();
        }

        var tasks = await _context.Tasks.Where(t => t.ProjectId == projectId).ToListAsync();
        return Ok(tasks);
    }

    [HttpPost("projects/{projectId:int}/tasks")]
    public async Task<IActionResult> CreateTask(int projectId, TaskCreateRequest request)
    {
        var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier) ?? "0");
        var project = await _context.Projects.FirstOrDefaultAsync(p => p.Id == projectId && p.OwnerId == userId);
        if (project == null)
        {
            return Forbid();
        }

        var task = new TaskItem
        {
            Titulo = request.Titulo,
            Estado = request.Estado,
            ProjectId = projectId
        };

        _context.Tasks.Add(task);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetTasks), new { projectId }, task);
    }

    [HttpPut("tasks/{id:int}/state")]
    public async Task<IActionResult> UpdateState(int id, TaskStateUpdateRequest request)
    {
        var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier) ?? "0");
        var task = await _context.Tasks.Include(t => t.Project).FirstOrDefaultAsync(t => t.Id == id);
        if (task?.Project == null || task.Project.OwnerId != userId)
        {
            return Forbid();
        }

        task.Estado = request.Estado;
        await _context.SaveChangesAsync();
        return Ok(task);
    }
}
