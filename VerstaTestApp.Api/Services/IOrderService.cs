using VerstaTestApp.Api.DTOs;

namespace VerstaTestApp.Api.Services;

public interface IOrderService
{
    Task<IEnumerable<OrderResponse>> GetAllAsync();
    Task<OrderResponse?> GetByIdAsync(int id);
    Task<OrderResponse> CreateAsync(CreateOrderRequest req);
}
