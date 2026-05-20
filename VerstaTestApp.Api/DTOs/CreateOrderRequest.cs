using System.ComponentModel.DataAnnotations;

namespace VerstaTestApp.Api.DTOs;

public record CreateOrderRequest(
    [Required, MinLength(1)] string SenderCity,
    [Required, MinLength(1)] string SenderAddress,
    [Required, MinLength(1)] string RecipientCity,
    [Required, MinLength(1)] string RecipientAddress,
    [Range(0.01, double.MaxValue)] decimal CargoWeight,
    DateTimeOffset PickupDate
);
