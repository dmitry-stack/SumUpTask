using System.Text.Json.Serialization;

namespace PlacesApp.Models;

public class GooglePlacesNewResponse
{
    [JsonPropertyName("places")] public List<GooglePlaceNewResult>? Places { get; set; }
}

public class GooglePlaceNewResult
{
    [JsonPropertyName("id")] public string Id { get; set; } = string.Empty;
    [JsonPropertyName("displayName")] public DisplayName? DisplayName { get; set; }
    [JsonPropertyName("formattedAddress")] public string? FormattedAddress { get; set; }
    [JsonPropertyName("addressComponents")] public List<AddressComponent>? AddressComponents { get; set; }
    [JsonPropertyName("rating")] public double Rating { get; set; }
    [JsonPropertyName("userRatingCount")] public int UserRatingCount { get; set; }
    [JsonPropertyName("nationalPhoneNumber")] public string? NationalPhoneNumber { get; set; }
    [JsonPropertyName("websiteUri")] public string? WebsiteUri { get; set; }
    [JsonPropertyName("priceLevel")] public string? PriceLevel { get; set; }
    [JsonPropertyName("types")] public List<string>? Types { get; set; }


    public string RequestedDistrict { get; set; } = "Unknown District";
}

public class AddressComponent
{
    [JsonPropertyName("longText")] public string LongText { get; set; } = string.Empty;
    [JsonPropertyName("types")] public List<string> Types { get; set; } = new();
    
}

public class DisplayName
{
    [JsonPropertyName("text")] public string Text { get; set; } = string.Empty;
}