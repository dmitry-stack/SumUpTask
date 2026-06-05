using System.ComponentModel.DataAnnotations;

namespace PlacesApp.Models;

public class PlaceEntity
{
    [Key] public string Id { get; set; } = string.Empty;
    public string City { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public string District { get; set; } = string.Empty;
    public double Rating { get; set; }
    public int UserRatingCount { get; set; }
    public string PhoneNumber { get; set; } = string.Empty;
    public string Website { get; set; } = string.Empty;
    public string PriceLevel { get; set; } = string.Empty;
    public string Services { get; set; } = string.Empty;
    public DateTime SavedAt { get; set; }
}