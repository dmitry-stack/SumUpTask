using System.Net.Http.Json;
using Microsoft.EntityFrameworkCore;
using PlacesApp.Data;
using PlacesApp.Models;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options => options.AddDefaultPolicy(p => p.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader()));
builder.Services.AddHttpClient();
builder.Services.AddDbContext<AppDbContext>();

var app = builder.Build();

app.UseCors();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.EnsureCreated();
}

app.MapGet("/api/places/{city}", async (string city, IHttpClientFactory clientFactory, AppDbContext db, IConfiguration config) =>
{
    var expirationTime = DateTime.UtcNow.AddDays(-1);
    var cachedPlaces = await db.Places
        .Where(p => p.City.ToLower() == city.ToLower() && p.SavedAt > expirationTime)
        .ToListAsync();

    if (cachedPlaces.Any())
    {
        var dtos = cachedPlaces.Select(p => new PlaceDto(
            p.Id, p.Name, p.Address, p.District, p.Rating, p.UserRatingCount, p.PhoneNumber, p.Website, p.PriceLevel,
            string.IsNullOrEmpty(p.Services) ? new string[0] : p.Services.Split(", ")));

        return Results.Ok(new { source = "database_sqlite", city = city, data = dtos });
    }

    var apiKey = config["GooglePlacesAPI"];
    var url = "https://places.googleapis.com/v1/places:searchText";
    var client = clientFactory.CreateClient();

    var allGooglePlaces = new List<GooglePlaceNewResult>();

    var targetDistricts = new[] { "Śródmieście", "Mokotów", "Wola", "Ursynów", "Praga-Południe", "Bielany" };

    foreach (var targetDistrict in targetDistricts)
    {
        var requestBody = new Dictionary<string, object>
        {
            { "textQuery", $"top beauty salons in {targetDistrict}, {city}" },
            { "pageSize", 20 }
        };

        var request = new HttpRequestMessage(HttpMethod.Post, url);
        request.Headers.Add("X-Goog-Api-Key", apiKey);
        request.Headers.Add("X-Goog-FieldMask", "places.id,places.displayName,places.formattedAddress,places.addressComponents,places.rating,places.userRatingCount,places.nationalPhoneNumber,places.websiteUri,places.priceLevel,places.types");
        request.Content = JsonContent.Create(requestBody);

        var response = await client.SendAsync(request);

        if (response.IsSuccessStatusCode)
        {
            var googleResponse = await response.Content.ReadFromJsonAsync<GooglePlacesNewResponse>();
            if (googleResponse?.Places != null)
            {
                foreach (var place in googleResponse.Places)
                {
                    place.RequestedDistrict = targetDistrict;
                }
                allGooglePlaces.AddRange(googleResponse.Places);
            }
        }

        await Task.Delay(300);
    }

    var distinctPlaces = allGooglePlaces
        .DistinctBy(p => p.Id)
        .Take(100)
        .ToList();

    if (!distinctPlaces.Any())
    {
        return Results.Problem($"Google found no places for {city}");
    }

    var oldPlaces = db.Places.Where(p => p.City.ToLower() == city.ToLower());
    db.Places.RemoveRange(oldPlaces);

    var newEntities = distinctPlaces.Select(g => {
        var district = g.AddressComponents?
            .FirstOrDefault(c => c.Types.Contains("neighborhood") || c.Types.Contains("sublocality") || c.Types.Contains("sublocality_level_1"))?.LongText ?? g.RequestedDistrict;

        return new PlaceEntity
        {
            Id = g.Id,
            City = city,
            Name = g.DisplayName?.Text ?? "Unknown",
            Address = g.FormattedAddress ?? "No address",
            District = district,
            Rating = g.Rating,
            UserRatingCount = g.UserRatingCount,
            PhoneNumber = g.NationalPhoneNumber ?? "No phone",
            Website = g.WebsiteUri ?? "No website",
            PriceLevel = !string.IsNullOrEmpty(g.PriceLevel) ? g.PriceLevel : "Not specified",
            Services = g.Types != null ? string.Join(", ", g.Types) : "",
            SavedAt = DateTime.UtcNow
        };
    }).ToList();

    await db.Places.AddRangeAsync(newEntities);
    await db.SaveChangesAsync();

    var resultDtos = newEntities.Select(p => new PlaceDto(
        p.Id, p.Name, p.Address, p.District, p.Rating, p.UserRatingCount, p.PhoneNumber, p.Website, p.PriceLevel,
        string.IsNullOrEmpty(p.Services) ? new string[0] : p.Services.Split(", ")));

    return Results.Ok(new { source = "google_api_new", city = city, data = resultDtos });
});

app.MapPut("/api/places/{id}", async (string id, UpdatePlaceRequest request, AppDbContext db) =>
{
    var place = await db.Places.FindAsync(id);
    if (place == null) return Results.NotFound();

    place.Name = request.Name ?? place.Name;
    place.Address = request.Address ?? place.Address;
    place.PhoneNumber = request.Phone ?? place.PhoneNumber;
    place.Website = request.Website ?? place.Website;
    place.PriceLevel = request.PriceLevel ?? place.PriceLevel;
    place.Services = request.Services != null ? string.Join(", ", request.Services) : place.Services;
    place.SavedAt = DateTime.UtcNow.AddDays(7);

    await db.SaveChangesAsync();
    return Results.Ok();
});

app.Run();