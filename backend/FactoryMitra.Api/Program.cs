using System.Text.Json.Serialization;
using FactoryMitra.Core;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton<MockFactory>();
builder.Services.ConfigureHttpJsonOptions(o => o.SerializerOptions.Converters.Add(new JsonStringEnumConverter()));
var app = builder.Build();
app.MapGet("/health", () => Results.Ok(new { status = "ok", mode = "mock" }));
// Allow only the three seeded demonstration scopes. Header is a demo selector, NOT authentication.
static string Tenant(HttpContext c)
{
    var requested = c.Request.Headers["X-Demo-Tenant"].ToString().ToLowerInvariant();
    return requested is "emea" or "apac" ? requested : "americas";
}
app.MapGet("/api/snapshot", (HttpContext c, MockFactory f) => f.Read(Tenant(c)));
app.MapPost("/api/simulate/tick", (HttpContext c, MockFactory f) => f.Tick(Tenant(c)));
app.MapPost("/api/simulate/reset", (HttpContext c, MockFactory f) => f.Reset(Tenant(c)));
app.MapPost("/api/orders", (HttpContext c, MockFactory f, NewOrder x) =>
    ToHttp(f.Create(Tenant(c),x)));
app.MapPost("/api/orders/{id}", (HttpContext c, MockFactory f, string id, OrderChange x) =>
    ToHttp(f.Update(Tenant(c),id,x)));
app.MapPost("/api/parts/{id}/consume", (HttpContext c, MockFactory f, string id, PartConsumption x) =>
    ToHttp(f.Consume(Tenant(c),id,x)));
static IResult ToHttp(CommandResult result) => result.Ok ? Results.Ok(result) : Results.BadRequest(result);
app.Run();
public partial class Program { }
