using Microsoft.EntityFrameworkCore;
using VerstaTestApp.Api.Data;
using VerstaTestApp.Api.DTOs;
using VerstaTestApp.Api.Models;

namespace VerstaTestApp.Api.Services;

public class OrderService(AppDbContext db) : IOrderService
{
    public async Task<IEnumerable<OrderResponse>> GetAllAsync() =>
        await db.Orders.Select(o => ToResponse(o)).ToListAsync();

    public async Task<OrderResponse?> GetByIdAsync(int id)
    {
        var order = await db.Orders.FindAsync(id);
        return order is null ? null : ToResponse(order);
    }

    public async Task<OrderResponse> CreateAsync(CreateOrderRequest req)
    {
        var order = new Order
        {
            SenderCity = req.SenderCity,
            SenderAddress = req.SenderAddress,
            RecipientCity = req.RecipientCity,
            RecipientAddress = req.RecipientAddress,
            CargoWeight = req.CargoWeight,
            PickupDate = req.PickupDate,
        };

        db.Orders.Add(order);
        await db.SaveChangesAsync();

        return ToResponse(order);
    }

    private static OrderResponse ToResponse(Order o) => new(
        o.Id, o.SenderCity, o.SenderAddress,
        o.RecipientCity, o.RecipientAddress,
        o.CargoWeight, o.PickupDate
    );
}
