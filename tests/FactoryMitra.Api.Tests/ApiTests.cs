using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc.Testing;

namespace FactoryMitra.Api.Tests;

public class ApiTests(WebApplicationFactory<Program> factory) : IClassFixture<WebApplicationFactory<Program>>
{
    private HttpClient Client(string shop)
    {
        var c = factory.CreateClient();
        c.DefaultRequestHeaders.Add("X-Demo-Tenant", shop);
        return c;
    }

    [Fact]
    public async Task HealthReportsOk()
    {
        var json = await factory.CreateClient().GetFromJsonAsync<JsonElement>("/health");
        Assert.Equal("ok", json.GetProperty("status").GetString());
    }

    [Fact]
    public async Task SnapshotUsesStringEnumsAndSelectedShop()
    {
        var json = await Client("chakan").GetFromJsonAsync<JsonElement>("/api/snapshot");
        Assert.Equal("chakan", json.GetProperty("tenant").GetString());
        Assert.StartsWith("MIDC Chakan", json.GetProperty("plant").GetString());
        Assert.Equal("Down", json.GetProperty("assets")[2].GetProperty("state").GetString());
    }

    [Fact]
    public async Task InvalidWorkOrderReturns400WithMessage()
    {
        var res = await Client("talegaon").PostAsJsonAsync("/api/orders",
            new { assetId = "NOPE", title = "x", type = "Corrective", priority = "High", assignee = "" });
        Assert.Equal(HttpStatusCode.BadRequest, res.StatusCode);
        var body = await res.Content.ReadFromJsonAsync<JsonElement>();
        Assert.Equal("Select an available asset.", body.GetProperty("message").GetString());
    }

    [Fact]
    public async Task CreateThenAssignWorkOrder()
    {
        var c = Client("bhosari");
        await c.PostAsync("/api/simulate/reset", null);
        var created = await c.PostAsJsonAsync("/api/orders",
            new { assetId = "CNC-104", title = "Check tailstock", type = "Inspection", priority = "Low", assignee = "" });
        Assert.Equal(HttpStatusCode.OK, created.StatusCode);
        var assigned = await c.PostAsJsonAsync("/api/orders/WO-108",
            new { action = "assign", assignee = "R. Jadhav", note = "", laborMinutes = 0, laborRatePerHour = 450, partsCost = 0, safetyReviewed = false });
        Assert.Equal(HttpStatusCode.OK, assigned.StatusCode);
    }
}
