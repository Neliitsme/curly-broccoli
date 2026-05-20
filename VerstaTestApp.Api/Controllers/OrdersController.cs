using Microsoft.AspNetCore.Mvc;
using VerstaTestApp.Api.DTOs;
using VerstaTestApp.Api.Services;

namespace VerstaTestApp.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OrdersController(IOrderService orders) : ControllerBase
{
    [HttpGet]
    public async Task<IEnumerable<OrderResponse>> GetAll() =>
        await orders.GetAllAsync();

    [HttpGet("{id:int}")]
    public async Task<ActionResult<OrderResponse>> GetById(int id)
    {
        var order = await orders.GetByIdAsync(id);
        return order is null ? NotFound() : Ok(order);
    }

    [HttpPost]
    public async Task<ActionResult<OrderResponse>> Create(CreateOrderRequest req)
    {
        var order = await orders.CreateAsync(req);
        return CreatedAtAction(nameof(GetById), new { id = order.Id }, order);
    }
}