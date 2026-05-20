namespace VerstaTestApp.Api.DTOs;

public record OrderResponse(
    int Id,
    string SenderCity,
    string SenderAddress,
    string RecipientCity,
    string RecipientAddress,
    decimal CargoWeight,
    DateTimeOffset PickupDate
);
