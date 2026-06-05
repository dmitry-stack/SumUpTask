namespace PlacesApp.Models;

public record PlaceDto(
    string Id,
    string Name,
    string Address,
    string District,
    double Rating,
    int ReviewsCount,
    string Phone,
    string Website,
    string PriceLevel,
    string[] Services
);

public record UpdatePlaceRequest(
    string Name,
    string Address,
    string Phone,
    string Website,
    string PriceLevel,
    string[] Services
);