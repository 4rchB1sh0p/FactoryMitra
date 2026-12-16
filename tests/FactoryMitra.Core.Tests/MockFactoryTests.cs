using FactoryMitra.Core;

namespace FactoryMitra.Core.Tests;

public class MockFactoryTests
{
    private const string Shop = "bhosari";
    private readonly MockFactory _factory = new();

    [Fact]
    public void SeedIsDeterministic()
    {
        var s = _factory.Read(Shop);
        Assert.Equal(6, s.Assets.Count);
        Assert.Equal(7, s.Orders.Count);
        Assert.Equal(2, s.Kpis.DuePm);
        Assert.Equal(2, s.Kpis.LowStockParts);
        Assert.StartsWith("MIDC Bhosari", s.Plant);
    }

    [Fact]
    public void SeedKpisMatchHandCalculation()
    {
        var k = _factory.Read(Shop).Kpis;
        Assert.Equal(3, k.MttrHours);           // (2 + 3 + 4) h / 3 completed repairs
        Assert.Equal(8193.8, k.MtbfHours);      // 32,775 run hours / 4 corrective orders
        Assert.Equal(82000m, k.EstimatedDowntimeCost); // 2 h × ₹5,000 + 3 h × ₹8,000 + 4 h × ₹12,000
    }

    [Theory]
    [InlineData("BHOSARI", "bhosari")]
    [InlineData("chakan", "chakan")]
    [InlineData("unknown", "bhosari")]
    [InlineData(null, "bhosari")]
    public void TenantKeysResolveToKnownShops(string? requested, string expected) =>
        Assert.Equal(expected, MockFactory.ResolveTenant(requested));

    [Fact]
    public void RejectsUnknownAssetAndEmptyTitle()
    {
        Assert.False(_factory.Create(Shop, new("NOPE", "Broken", "Corrective", Priority.High, "")).Ok);
        Assert.False(_factory.Create(Shop, new("CNC-101", " ", "Corrective", Priority.High, "")).Ok);
    }

    [Fact]
    public void FullWorkOrderLifecycleUpdatesHistoryCostAndPmMeter()
    {
        Assert.True(_factory.Create(Shop, new("CNC-101", "Check lubrication", "Preventive", Priority.Medium, "T. Deshmukh")).Ok);
        Assert.False(_factory.Update(Shop, "WO-108", new("complete", null, "", 20, 450, 0, true)).Ok); // cannot skip start
        Assert.True(_factory.Update(Shop, "WO-108", new("start", null, "", 0, 450, 0, false)).Ok);
        Assert.True(_factory.Consume(Shop, "SP-012", new(2, "WO-108")).Ok);
        Assert.False(_factory.Update(Shop, "WO-108", new("complete", null, "", 45, 450, 0, false)).Ok); // no safety review
        Assert.True(_factory.Update(Shop, "WO-108", new("complete", null, "done", 45, 450, 0, true)).Ok);

        var s = _factory.Read(Shop);
        var order = s.Orders.Single(o => o.Id == "WO-108");
        Assert.Equal(OrderState.Completed, order.State);
        Assert.Equal(1900m, order.PartsCost);                 // 2 × ₹950
        Assert.Equal(4, s.History.Count);
        Assert.Equal(337.50m + 1900m, s.History[0].Cost);     // labour + parts
        Assert.Equal(4210, s.Assets.Single(a => a.Id == "CNC-101").LastPmHours); // PM meter reset
        Assert.Equal(16, s.Parts.Single(p => p.Id == "SP-012").OnHand);
    }

    [Fact]
    public void PartsCannotGoNegativeOrGoToClosedOrders()
    {
        Assert.False(_factory.Consume(Shop, "SP-012", new(999, "WO-101")).Ok);
        Assert.False(_factory.Consume(Shop, "SP-012", new(0, "WO-101")).Ok);
        Assert.False(_factory.Consume(Shop, "SP-012", new(1, "WO-105")).Ok); // completed order
    }

    [Fact]
    public void ShopsAreIsolated()
    {
        _factory.Create(Shop, new("CNC-101", "Extra", "Inspection", Priority.Low, ""));
        Assert.Equal(8, _factory.Read(Shop).Orders.Count);
        Assert.Equal(7, _factory.Read("chakan").Orders.Count);
    }

    [Fact]
    public void TickAdvancesClockAndResetRestoresSeed()
    {
        var start = _factory.Read(Shop).SampledAt;
        Assert.Equal(start.AddMinutes(15), _factory.Tick(Shop).SampledAt);
        _factory.Create(Shop, new("CNC-101", "Extra", "Inspection", Priority.Low, ""));
        var reset = _factory.Reset(Shop);
        Assert.Equal(7, reset.Orders.Count);
        Assert.Equal(start, reset.SampledAt);
    }
}
