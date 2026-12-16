using FactoryMitra.Core;

namespace FactoryMitra.Core.Tests;

public class MaintenanceRulesTests
{
    private static Asset Machine(int run, int every, int last) =>
        new("A", "Test VMC", "VMC", "Plant", "Cell", AssetState.Running, run, every, last, 6000m, 1, 40);

    private static WorkOrder Order(OrderState state, string type = "Corrective", int minutes = 0) =>
        new("WO-1", "A", "Task", type, Priority.Medium, state, "A. Patil", DateTimeOffset.UnixEpoch,
            null, null, minutes, 450m, 0m, "", false);

    [Theory]
    [InlineData(750, 250, 500, true)]   // exactly at the interval: due (inclusive)
    [InlineData(749, 250, 500, false)]  // one hour before: not due
    [InlineData(900, 250, 500, true)]   // overdue
    public void PmIsDueAtOrAfterInterval(int run, int every, int last, bool expected) =>
        Assert.Equal(expected, MaintenanceRules.IsPmDue(Machine(run, every, last)));

    [Theory]
    [InlineData(3, 3, 12, 9)]  // at minimum: reorder up to max
    [InlineData(0, 3, 12, 12)]
    [InlineData(4, 3, 12, 0)]  // above minimum: no reorder
    public void ReorderFillsUpToMaximum(int onHand, int min, int max, int expected) =>
        Assert.Equal(expected, MaintenanceRules.SuggestedReorder(new Part("P", "Part", onHand, min, max, 100m, "V")));

    [Fact]
    public void LaborCostIsMinutesTimesHourlyRate() =>
        Assert.Equal(337.50m, MaintenanceRules.LaborCost(Order(OrderState.Completed, minutes: 45)));

    [Fact]
    public void KpisAreNullWithoutFailuresOrRepairs()
    {
        var k = MaintenanceRules.Calculate([Machine(1000, 500, 0)], [Order(OrderState.Open, "Preventive")], [], []);
        Assert.Null(k.MtbfHours);
        Assert.Null(k.MttrHours);
    }

    [Fact]
    public void MtbfAndMttrUseCorrectiveOrdersOnly()
    {
        var orders = new[]
        {
            Order(OrderState.Completed, minutes: 120),
            Order(OrderState.Completed, minutes: 240),
            Order(OrderState.InProgress),
            Order(OrderState.Completed, "Preventive", 600),
        };
        var k = MaintenanceRules.Calculate([Machine(900, 500, 0)], orders, [], []);
        Assert.Equal(300, k.MtbfHours);   // 900 h / 3 corrective orders
        Assert.Equal(3, k.MttrHours);     // (2 h + 4 h) / 2 completed repairs
    }

    [Theory]
    [InlineData(OrderState.Open, "assign", "R. Jadhav", true)]
    [InlineData(OrderState.Open, "assign", " ", false)]
    [InlineData(OrderState.Assigned, "start", null, true)]
    [InlineData(OrderState.Open, "start", null, false)]
    [InlineData(OrderState.Completed, "assign", "R. Jadhav", false)]
    public void WorkOrderTransitionsFollowTheLifecycle(OrderState from, string action, string? assignee, bool ok) =>
        Assert.Equal(ok, MaintenanceRules.ValidateTransition(Order(from), new(action, assignee, null, 0, 450m, 0, false)).Ok);

    [Fact]
    public void CompletionRequiresSafetyReview()
    {
        var o = Order(OrderState.InProgress);
        Assert.False(MaintenanceRules.ValidateTransition(o, new("complete", null, "", 30, 450m, 0, false)).Ok);
        Assert.True(MaintenanceRules.ValidateTransition(o, new("complete", null, "", 30, 450m, 0, true)).Ok);
    }

    [Fact]
    public void NegativeLaborOrCostIsRejected() =>
        Assert.False(MaintenanceRules.ValidateTransition(Order(OrderState.InProgress),
            new("complete", null, "", -5, 450m, 0, true)).Ok);
}
