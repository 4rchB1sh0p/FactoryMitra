namespace FactoryMitra.Core;

public static class MaintenanceRules
{
    public static bool IsPmDue(Asset asset) => asset.RunHours - asset.LastPmHours >= asset.PmEveryHours;
    public static bool IsLow(Part part) => part.OnHand <= part.Min;
    public static int SuggestedReorder(Part part) => IsLow(part) ? Math.Max(0, part.Max - part.OnHand) : 0;
    public static decimal LaborCost(WorkOrder order) => decimal.Round(order.LaborMinutes * order.LaborRatePerHour / 60m, 2);

    // MTBF: recorded operating hours of a defined cohort divided by corrective failures.
    // MTTR: sum of recorded corrective repair hours divided by completed corrective repairs.
    // No failures or completed repairs => no statistically meaningful KPI, not zero.
    public static Kpis Calculate(IReadOnlyCollection<Asset> assets,
        IReadOnlyCollection<WorkOrder> orders, IReadOnlyCollection<Part> parts,
        IReadOnlyCollection<MaintenanceEvent> history)
    {
        var corrective = orders.Where(x => x.Type.Equals("Corrective", StringComparison.OrdinalIgnoreCase)).ToArray();
        var failures = corrective.Length;
        var completed = corrective.Where(x => x.State == OrderState.Completed).ToArray();
        double? mtbf = failures == 0 ? null : Math.Round((double)assets.Sum(x => x.RunHours) / failures, 1);
        double? mttr = completed.Length == 0 ? null : Math.Round(completed.Sum(x => x.LaborMinutes) / 60d / completed.Length, 2);
        var estimatedDowntime = history.Sum(x => assets.FirstOrDefault(a => a.Id == x.AssetId)?.CostPerDowntimeHour * x.DowntimeMinutes / 60m ?? 0m);
        var spent = completed.Sum(x => LaborCost(x) + x.PartsCost);
        return new Kpis(assets.Count, assets.Count(x => x.State == AssetState.Running),
            orders.Count(x => x.State != OrderState.Completed), assets.Count(IsPmDue),
            parts.Count(IsLow), mtbf, mttr, decimal.Round(estimatedDowntime, 2), spent);
    }

    public static CommandResult ValidateTransition(WorkOrder order, OrderChange change)
    {
        if (string.IsNullOrWhiteSpace(change.Action)) return new(false, "Select a work-order action.");
        if (change.LaborMinutes < 0 || change.LaborMinutes > 100000 || change.LaborRatePerHour < 0 || change.PartsCost < 0)
            return new(false, "Labor and cost values must be non-negative and within limits.");
        return change.Action.ToLowerInvariant() switch
        {
            "assign" when (order.State is OrderState.Open or OrderState.Assigned) && !string.IsNullOrWhiteSpace(change.Assignee) => new(true, "Assigned"),
            "start" when order.State == OrderState.Assigned => new(true, "Started"),
            "complete" when order.State == OrderState.InProgress && change.SafetyReviewed => new(true, "Completed"),
            "complete" when !change.SafetyReviewed => new(false, "Record the safety review before you close an order."),
            _ => new(false, "The requested transition is not allowed for this status.")
        };
    }
}
